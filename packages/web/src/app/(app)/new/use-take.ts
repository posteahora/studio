import { useRef, useState } from 'react';
import { api, ApiError, unwrap } from '@/lib/api';
import { useT } from '@/lib/i18n';
import { untouched, type Take } from './start-plan';

const TYPES: Record<string, string> = { mp4: 'video/mp4', m4v: 'video/mp4', mov: 'video/quicktime', webm: 'video/webm' };
export const ACCEPT = 'video/mp4,video/quicktime,video/webm,.mp4,.mov,.m4v,.webm';
const MAX_MEGABYTES = 1500;

export type TakeProblem = 'not-video' | 'silent' | 'large' | 'failed';
export type TakeState = { t: 'none' } | { t: 'sending'; share: number } | { t: 'problem'; what: TakeProblem; said?: string };

/** What the browser can tell of a recording before it is sent. Null where it cannot: a phone's HEVC clip may not open in every browser. */
interface Look {
  seconds: number | null;
  picture: string | null;
  /** False only when the clip surely has no sound at all. */
  sound: boolean | null;
}

async function lookAt(file: File): Promise<Look> {
  const url = URL.createObjectURL(file);
  const video = Object.assign(document.createElement('video'), { muted: true, playsInline: true, preload: 'auto', src: url });
  const when = (event: string, ms: number) =>
    new Promise<boolean>((done) => {
      video.addEventListener(event, () => done(true), { once: true });
      video.addEventListener('error', () => done(false), { once: true });
      setTimeout(() => done(false), ms);
    });
  try {
    if (!(await when('loadeddata', 6000)) || !video.videoWidth) return { seconds: null, picture: null, sound: null };
    const canvas = Object.assign(document.createElement('canvas'), { width: 180, height: Math.round((180 * video.videoHeight) / video.videoWidth) });
    canvas.getContext('2d')?.drawImage(video, 0, 0, canvas.width, canvas.height);
    const picture = canvas.toDataURL('image/jpeg', 0.7);
    // No browser says plainly whether a clip has sound. Chrome and Safari count the bytes of it they have played, Firefox has a flag.
    const heard = video as HTMLVideoElement & { webkitAudioDecodedByteCount?: number; mozHasAudio?: boolean };
    let sound: boolean | null = heard.mozHasAudio ?? null;
    if (sound === null && heard.webkitAudioDecodedByteCount !== undefined && (await video.play().then(() => true, () => false))) {
      for (let wait = 0; wait < 12 && !heard.webkitAudioDecodedByteCount && !video.ended; wait++) await new Promise((next) => setTimeout(next, 100));
      sound = heard.webkitAudioDecodedByteCount > 0 ? true : video.currentTime > 0 ? false : null;
      video.pause();
    }
    return { seconds: Number.isFinite(video.duration) ? video.duration : null, picture, sound };
  } finally {
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(url);
  }
}

/** Puts the bytes where the API said, telling how far it is. `fetch` cannot say that of what it sends. */
const send = (to: { url: string; method: string; headers: Record<string, string> }, file: File, tell: (share: number) => void, stop: AbortSignal) =>
  new Promise<void>((done, fail) => {
    const request = new XMLHttpRequest();
    request.open(to.method, to.url);
    for (const [name, value] of Object.entries(to.headers)) request.setRequestHeader(name, value);
    request.upload.onprogress = (event) => event.lengthComputable && tell(event.loaded / event.total);
    request.onload = () => (request.status < 300 ? done() : fail(new Error(String(request.status))));
    request.onerror = () => fail(new Error('network'));
    request.onabort = () => fail(new DOMException('Stopped', 'AbortError'));
    stop.addEventListener('abort', () => request.abort());
    request.send(file);
  });

/** A project for the video, by the first free name: my-video, my-video-2 and so on. Claude gives it its title. */
async function newProject(called: string): Promise<string> {
  const stem = called.normalize('NFD').replace(/[^A-Za-z0-9 ]/g, '').toLowerCase().replace(/ +/g, '-');
  for (let number = 1; ; number++) {
    try {
      return (await unwrap(api.projects.create({ body: { name: number === 1 ? stem : `${stem}-${number}`, source: 'web' } }))).name;
    } catch (error) {
      if (!(error instanceof ApiError && error.code === 'project_name_taken') || number > 500) throw error;
    }
  }
}

/**
 * Whether the kept recording is still where the draft says: the same file, in a project of this user's that nothing was
 * written in since. A name alone does not say so, since the next project may have the same one.
 */
export async function takeStands(take: Take): Promise<boolean> {
  try {
    const params = { name: take.project };
    const [project, { files }] = await Promise.all([unwrap(api.projects.get({ params })), unwrap(api.files.list({ params, query: { prefix: take.path } }))]);
    return untouched(project) && files.some((file) => file.id === take.fileId && file.status === 'ready');
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return false;
    throw error;
  }
}

/** Takes a recording in: looks at it, makes the video's project and sends the file there. It goes on while the person answers the next questions. */
export function useTake(take: Take | null, onTake: (take: Take) => void) {
  const t = useT();
  const [state, setState] = useState<TakeState>({ t: 'none' });
  const running = useRef<AbortController | null>(null);

  const add = async (file: File) => {
    running.current?.abort();
    const run = (running.current = new AbortController());
    const tell = (next: TakeState) => running.current === run && setState(next);
    const extension = /\.([a-z0-9]+)$/i.exec(file.name)?.[1]?.toLowerCase() ?? '';
    const type = TYPES[extension];
    if (!type) return tell({ t: 'problem', what: 'not-video' });
    if (file.size > MAX_MEGABYTES * 1024 * 1024) return tell({ t: 'problem', what: 'large' });
    tell({ t: 'sending', share: 0 });
    let left: { name: string; id: string } | null = null;
    try {
      const seen = await lookAt(file);
      if (run.signal.aborted) return;
      if (seen.sound === false) return tell({ t: 'problem', what: 'silent' });
      const project = take?.project ?? (await newProject(t('My video')));
      const { file: record, upload } = await unwrap(api.files.createUpload({ params: { name: project }, body: { path: `raw/take-${crypto.randomUUID().slice(0, 8)}.${extension}`, contentType: type } }));
      left = { name: project, id: record.id };
      await send(upload, file, (share) => tell({ t: 'sending', share }), run.signal);
      await unwrap(api.files.completeUpload({ params: { name: project, id: record.id } }));
      if (run.signal.aborted) throw new DOMException('Stopped', 'AbortError');
      left = null;
      // The recording it replaces would only confuse Claude. If it cannot be removed, the request still names the right one.
      if (take && take.fileId !== record.id) await api.files.delete({ params: { name: project, id: take.fileId } });
      onTake({ project, fileId: record.id, path: record.path, seconds: seen.seconds, picture: seen.picture });
      tell({ t: 'none' });
    } catch (error) {
      // What was stopped halfway is taken away again; the recording there was before stays as it is.
      if (left) void api.files.delete({ params: left });
      if (!run.signal.aborted) tell({ t: 'problem', what: 'failed', said: error instanceof ApiError ? error.message : undefined });
    }
  };
  return { state, add, stop: () => { running.current?.abort(); running.current = null; setState({ t: 'none' }); } };
}
