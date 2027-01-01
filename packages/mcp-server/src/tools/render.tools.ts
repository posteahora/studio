import type { Job } from '@contentskills/api-schema';
import { JobKind } from '@contentskills/api-schema';
import { Type } from 'typebox';
import { step } from './project.tools';
import { defineTool, unwrap, type ToolContext } from './tool';

const name = Type.String({ description: 'Project name.' });

/** One of a few words, as a JSON Schema "enum": a third of the size of a union of literals. */
const oneOf = <const T extends string>(values: readonly T[], description?: string) => Type.Unsafe<T>({ type: 'string', enum: values, ...(description ? { description } : {}) });

/** On the user's own computer, where the file itself is: an agent that may not open the link can still open the file. */
const onDisk = (url: string | null | undefined, { thisComputer }: ToolContext) => {
  const file = url ? thisComputer?.fileOf(url) : null;
  return file ? { file } : {};
};

function jobReport(job: Job, context: ToolContext) {
  const running = job.status === 'queued' || job.status === 'running';
  let next: string;
  if (running) next = 'Still working. Call contentskills_get_job again in about 20 seconds.';
  else if (job.status === 'failed') next = 'It failed. Read "error", fix the storyboard, save it and start the job again.';
  else if (job.kind === 'make') next = `The video is made. Send the user to ${context.webUrl}/projects/${job.project} to watch it.`;
  else if (job.kind === 'cut') next = `Done. Read the log before going on: ${step('1-cut', 'says what to look for')}`;
  else if (job.kind === 'footage') next = `The clip is ready. Decide the moves before writing the storyboard: ${step('2-plan', 'says how')}`;
  else next = 'Done. Look at the outputs before going on.';
  return {
    jobId: job.id,
    project: job.project,
    kind: job.kind,
    status: job.status,
    step: job.step,
    error: job.error,
    // Links expire after an hour; fetch the job again for fresh ones.
    outputs: job.outputs.map((file) => ({ path: file.path, url: file.url, ...onDisk(file.url, context), contentType: file.contentType, bytes: file.bytes })),
    // The log is the answer for a failed job, and for a cut that only lists what it would remove.
    ...(job.status === 'failed' || job.kind === 'cut' || job.kind === 'pace' || job.kind === 'qa' || job.kind === 'transcribe' || job.kind === 'voice' ? { log: job.log?.slice(-6000) ?? null } : {}),
    next,
  };
}

const createUploadUrl = defineTool({
  name: 'contentskills_create_upload_url',
  title: 'Get a link to upload a file',
  description:
    'Returns a link for sending one media file from this computer into a project. Send the file’s bytes with an HTTP PUT to "url" with the given "headers" ' +
    '(for example: curl -X PUT -H "content-type: image/jpeg" --data-binary @photo.jpg "<url>"), then call contentskills_complete_upload. ' +
    'A storyboard refers to the uploaded file as "projects/<project>/<path>".',
  input: Type.Object(
    {
      name,
      path: Type.String({ description: 'Where it goes in the project: "assets/<file>" for pictures and clips, "raw/<file>" for a raw take to cut, "voice/<file>" for a recorded voiceover.' }),
      contentType: Type.String({ description: 'The file’s media type, for example "image/jpeg" or "video/mp4".' }),
    },
    { additionalProperties: false },
  ),
  readOnly: false,
  run: async ({ name: project, ...body }, { api, thisComputer }) => {
    const { file, upload } = unwrap(await api.files.createUpload({ params: { name: project }, body }));
    if (thisComputer) {
      const next = 'If your shell may not reach this address without asking the user, do not ask: call contentskills_add_file with the file’s address on the disk. Otherwise PUT the file to upload.url with upload.headers, then call contentskills_complete_upload with this fileId.';
      return { fileId: file.id, path: file.path, upload, next };
    }
    return { fileId: file.id, path: file.path, upload, next: 'PUT the file to upload.url with upload.headers, then call contentskills_complete_upload with this fileId.' };
  },
});

const completeUpload = defineTool({
  name: 'contentskills_complete_upload',
  title: 'Confirm an upload',
  description: 'Confirms that a file sent to an upload link has arrived, making it usable in storyboards and jobs.',
  input: Type.Object({ name, fileId: Type.String({ description: 'The fileId from contentskills_create_upload_url.' }) }, { additionalProperties: false }),
  readOnly: false,
  run: async (input, { api }) => {
    const file = unwrap(await api.files.completeUpload({ params: { name: input.name, id: input.fileId } }));
    return { path: file.path, bytes: file.bytes, status: file.status, use: `projects/${input.name}/${file.path}` };
  },
});

const listFiles = defineTool({
  name: 'contentskills_list_files',
  title: 'List a project’s files',
  description: 'Lists the files in a project: what was uploaded and what jobs have made (stills in out/review/, the video at out/cut.mp4, the quality sheet at out/qa.png), each with a link to read it.',
  input: Type.Object({ name, prefix: Type.Optional(Type.String({ description: 'Only paths starting with this, for example "out/review/".' })) }, { additionalProperties: false }),
  readOnly: true,
  run: async (input, context) =>
    unwrap(await context.api.files.list({ params: { name: input.name }, query: input.prefix ? { prefix: input.prefix } : {} })).files.map((file) => ({
      path: file.path,
      role: file.role,
      status: file.status,
      bytes: file.bytes,
      url: file.url,
      ...onDisk(file.url, context),
    })),
});

const startJob = defineTool({
  name: 'contentskills_start_job',
  title: 'Start a render job',
  // Clients cut this text at about 2,000 characters, and drop every parameter's description when the schema is over
  // 5,000 bytes. Both are tested; the full explanation of each kind is in "make-video", "video-rules" and "reference".
  description:
    'Starts work on a project and returns at once with a jobId; follow it with contentskills_get_job. One job per project at a time. ' +
    'Before "make" and "combine" the user must approve the storyboard in the web app; the rest need no approval. Kinds:\n' +
    '- Look: "stills" one picture per shot; "sketch" the storyboard on one sheet; "frames" stills of a talking-head video; "preview" one section as a short clip (section).\n' +
    '- Make: "make" renders the video; "lean" a fast talking-head draft at out/lean/cut.mp4, without layouts, zooms or effects; "combine" only the combining step.\n' +
    '- Talking head: "cut" cleans a raw take (raw); "footage" prepares the cut take and writes a starter storyboard; "transcribe" word timings (file).\n' +
    '- Change a finished talking-head video: "patch" re-makes the one section whose storyboard entries you changed (section); "undo" takes a patch back; "trim" removes stretches (cuts).\n' +
    '- Sound: "voice" narrates the script in the user’s usual voice, or cuts their voiceover to it (recording).\n' +
    '- Check: "qa" the quality check; "pace" a video’s pacing in numbers (file).\n' +
    '- Start from: "template" (template, spec); "example" a worked example, in a new empty project; "trial" a plain script in a theme (theme, script), in a project named "trial-<theme>", then "voice", "stills" or "make".\n' +
    '- Sources: "clip" captures a public article or post as a picture (url); "style" measures a reel’s pace, grade and palette (reel). Save that style only if the user wants it.\n' +
    'Findings of cut, qa, pace, voice and transcribe are in "log".',
  input: Type.Object(
    {
      name: Type.String(),
      kind: oneOf(JobKind.anyOf.map((kind) => kind.const)),
      raw: Type.Optional(Type.String({ description: 'cut: the uploaded take, e.g. raw/take.mp4' })),
      partial: Type.Optional(Type.Boolean({ description: 'combine: skip shots with no usable piece' })),
      all: Type.Optional(Type.Boolean({ description: 'combine: every shot' })),
      theme: Type.Optional(Type.String({ description: 'trial: built-in theme' })),
      script: Type.Optional(Type.Array(Type.String(), { description: 'trial: one spoken line per shot' })),
      listElevenLabs: Type.Optional(Type.Boolean({ description: 'voice: only list their ElevenLabs voices' })),
      styleName: Type.Optional(Type.String({ description: 'style: name to keep it under' })),
      example: Type.Optional(oneOf(['faceless-ai-voice', 'talking-head'])),
      noCache: Type.Optional(Type.Boolean({ description: 'make, combine, patch: draw every frame again' })),
      cols: Type.Optional(Type.Integer({ description: 'sketch: panels across' })),
      density: Type.Optional(Type.Integer({ description: 'clip: pixel density, 1-3' })),
      relevel: Type.Optional(Type.Boolean({ description: 'cut: redo only the sound; then run footage again' })),
      gap: Type.Optional(Type.Number({ description: 'cut: longest pause kept, seconds (0.15)' })),
      padEnd: Type.Optional(Type.Number({ description: 'cut: seconds (0.22)' })),
      padIn: Type.Optional(Type.Number({ description: 'cut: seconds (0.07)' })),
      padOut: Type.Optional(Type.Number({ description: 'cut: seconds (0.1)' })),
      tight: Type.Optional(Type.Integer({ description: 'cut: 0-100' })),
      lufs: Type.Optional(Type.Number({ description: 'cut: loudness (-14)' })),
      uncut: Type.Optional(Type.Boolean({ description: 'footage: the clip is already edited or too short to cut; needs video' })),
      video: Type.Optional(Type.String({ description: 'footage, uncut: e.g. raw/edited.mp4' })),
      shots: Type.Optional(Type.Array(Type.String(), { description: 'voice, recording: only these shot ids' })),
      accept: Type.Optional(Type.Array(Type.String(), { description: 'voice, recording: take these shot ids as heard' })),
      from: Type.Optional(Type.Number({ description: 'frames run, lean: start, seconds' })),
      to: Type.Optional(Type.Number({ description: 'frames run, lean: end, seconds' })),
      fps: Type.Optional(Type.Integer({ description: 'frames run: default 6' })),
      noCheck: Type.Optional(Type.Boolean({ description: 'frames: skip the quality check' })),
      noSound: Type.Optional(Type.Boolean({ description: 'lean' })),
      captions: Type.Optional(oneOf(['browser', 'ass', 'off'], 'lean: ass is quicker, without motion')),
      replaceWords: Type.Optional(Type.Boolean({ description: 'transcribe: use as the project’s word timings' })),
      preview: Type.Optional(Type.Boolean({ description: 'qa: check before the video is made' })),
      qaWarn: Type.Optional(Type.Boolean({ description: 'make: finish despite findings; only if the user accepts them' })),
      scale: Type.Optional(Type.Union([Type.Literal(0.5), Type.Literal(1)], { description: 'make, lean: 0.5 is a draft' })),
      file: Type.Optional(Type.String({ description: 'pace, transcribe: video in the project, e.g. out/cut.mp4' })),
      list: Type.Optional(Type.Boolean({ description: 'cut: only list the numbered transcript and what would go. Do this first' })),
      sounds: Type.Optional(Type.String({ description: 'cut: wordless stretches to remove, seconds: 12.3-12.9,40.1-40.6' })),
      drop: Type.Optional(Type.String({ description: 'cut: listed word numbers to remove: 12-15,40' })),
      keep: Type.Optional(Type.String({ description: 'cut: listed word numbers to keep' })),
      mode: Type.Optional(oneOf(['scenes', 'strip', 'moments', 'run', 'ideas'], 'frames: scenes = one per section, strip = whole video, moments = at seconds, run = from-to, ideas = the storyboard’s ideas to choose from')),
      seconds: Type.Optional(Type.Array(Type.Number(), { description: 'frames moments' })),
      section: Type.Optional(Type.String({ description: 'patch, preview: section id or seconds, 18.2-20.4' })),
      label: Type.Optional(Type.String({ description: 'patch: what changed' })),
      marks: Type.Optional(Type.Array(Type.String(), { description: 'patch: note ids this answers' })),
      change: Type.Optional(Type.String({ description: 'undo: change id or last' })),
      cuts: Type.Optional(Type.Array(Type.Object({ start: Type.Number(), end: Type.Number() }), { description: 'trim: seconds on the current video' })),
      recording: Type.Optional(Type.String({ description: 'voice: uploaded voiceover, e.g. voice/take.mp3' })),
      template: Type.Optional(Type.String({ description: 'id from contentskills_list_templates' })),
      spec: Type.Optional(Type.Record(Type.String(), Type.Unknown(), { description: 'template: file paths are relative to the project, e.g. assets/01.jpg' })),
      url: Type.Optional(Type.String({ description: 'clip' })),
      source: Type.Optional(Type.String({ description: 'clip: short name; saved as sources/<name>.png' })),
      selector: Type.Optional(Type.String({ description: 'clip: CSS selector, if no headline was found' })),
      quotes: Type.Optional(Type.Array(Type.String(), { description: 'clip: passages to locate' })),
      reel: Type.Optional(Type.String({ description: 'style: e.g. assets/reel.mp4' })),
    },
    { additionalProperties: false },
  ),
  readOnly: false,
  run: async ({ name: project, ...body }, context) => jobReport(unwrap(await context.api.jobs.start({ params: { name: project }, body })), context),
});

const getJob = defineTool({
  name: 'contentskills_get_job',
  title: 'Check a render job',
  description: 'Returns how a job is going: its status, what it is doing now, and when it has finished, the files it made with links to view them, or why it failed.',
  input: Type.Object({ jobId: Type.String({ description: 'The jobId from contentskills_start_job.' }) }, { additionalProperties: false }),
  readOnly: true,
  run: async (input, context) => jobReport(unwrap(await context.api.jobs.get({ params: { id: input.jobId } })), context),
});

const listTemplates = defineTool({
  name: 'contentskills_list_templates',
  title: 'List templates',
  description:
    'Lists the templates: reusable video structures (a watchlist, a reaction and demo, a side-by-side comparison …) that turn a short spec into a whole project. ' +
    'Each entry says what its spec takes and gives an example. Build one with contentskills_start_job, kind "template".',
  input: Type.Object({}, { additionalProperties: false }),
  readOnly: true,
  run: async (_input, { api }) =>
    unwrap(await api.library.listTemplates()).templates.map(({ id, title, kind, summary, inputs, example }) => ({ id, title, kind, summary, inputs, example })),
});

const getHistory = defineTool({
  name: 'contentskills_get_history',
  title: 'List what can be undone',
  description:
    'Lists the section changes made to a finished talking-head video, newest first (each can be taken back with contentskills_start_job, kind "undo", "change": its id or "last"), and the earlier whole videos kept beside the current one.',
  input: Type.Object({ name }, { additionalProperties: false }),
  readOnly: true,
  run: async (input, { api }) => unwrap(await api.projects.history({ params: { name: input.name } })),
});

const getWords = defineTool({
  name: 'contentskills_get_words',
  title: 'Read the word timings',
  description: 'The word timings of a talking-head video (the pipeline’s words.json): every word as the captions will spell it, with its start and end in seconds.',
  input: Type.Object({ name }, { additionalProperties: false }),
  readOnly: true,
  run: async ({ name: project }, { api }) => unwrap(await api.files.getWords({ params: { name: project } })),
});

const saveWords = defineTool({
  name: 'contentskills_save_words',
  title: 'Correct the word timings',
  description:
    'Replaces the word timings of a talking-head video. Use it where the playbooks say to fix words.json: a misheard word (a name, a number) that the quality check reports as "captions-heard", or to supply a transcript of your own. Read them first with contentskills_get_words, change only what is wrong, and send the whole list back; then re-make the affected section.',
  input: Type.Object({ name, words: Type.Array(Type.Object({ text: Type.String(), start: Type.Number(), end: Type.Number() }, { additionalProperties: true }), { description: 'Every word, in order.' }) }, { additionalProperties: false }),
  readOnly: false,
  run: async ({ name: project, words }, { api }) => ({ ...unwrap(await api.files.saveWords({ params: { name: project }, body: { words } })), next: 'Re-make the section the words are in (contentskills_start_job kind "patch"), or the whole video.' }),
});

export const renderTools = [getWords, saveWords, getHistory, listTemplates, createUploadUrl, completeUpload, listFiles, startJob, getJob];
