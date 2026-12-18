import { api, unwrap } from './api';

/** The file to keep or publish: the version marked as finished, else the latest one made. Its link works for an hour. */
export async function finishedVideo(project: string): Promise<{ path: string; url: string } | null> {
  const { files } = await unwrap(api.files.list({ params: { name: project }, query: { prefix: 'out/' } }));
  for (const path of ['out/final.mp4', 'out/cut.mp4']) {
    const url = files.find((file) => file.path === path)?.url;
    if (url) return { path, url };
  }
  return null;
}
