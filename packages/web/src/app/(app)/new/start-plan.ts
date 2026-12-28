/** What the guided start asks, in which order, and what it hands to Claude. No screen here: see `start.tsx`. */
import type { LibraryItem, ProjectSummary } from '@contentskills/api-schema';

export type Step = 'style' | 'kind' | 'video' | 'letters' | 'captions' | 'ready';

/** A recording that is in the studio, in a project of its own. */
export interface Take {
  project: string;
  fileId: string;
  /** Where it is in the project, `raw/…`. */
  path: string;
  seconds: number | null;
  /** Its first frame, small, to show it by. */
  picture: string | null;
}

/** The choices made so far. Kept in this browser until Claude starts, so that leaving the page loses nothing. */
export interface Draft {
  step: Step;
  theme: string | null;
  look: string | null;
  letters: string | null;
  captions: string | null;
  take: Take | null;
}
export const EMPTY: Draft = { step: 'style', theme: null, look: null, letters: null, captions: null, take: null };

/** One of a theme's looks: its sub-style. */
export interface Look {
  id: string;
  title: string;
  description?: string;
  specimen?: string;
}

const KEY = 'cs-new-video';
const STEPS: Step[] = ['style', 'kind', 'video', 'letters', 'captions', 'ready'];

/** A theme's name, as an address or a kept draft may carry it. Whether there is such a theme is for the list of themes to say. */
export const styleNamed = (value: unknown) => (typeof value === 'string' && /^[a-z0-9][a-z0-9-]{0,59}$/.test(value) ? value : null);

/** A kept recording. It names a project and a file and goes into Claude's request, so nothing but what the start itself writes passes. */
function takeFrom(found: Partial<Record<keyof Take, unknown>> | null | undefined): Take | null {
  const { project, fileId, path, seconds, picture } = found ?? {};
  if (typeof project !== 'string' || !/^[a-z0-9][a-z0-9-]{0,59}$/.test(project)) return null;
  if (typeof fileId !== 'string' || !/^[0-9a-f-]{36}$/.test(fileId)) return null;
  if (typeof path !== 'string' || !/^raw\/take-[0-9a-f]{8}\.(mp4|m4v|mov|webm)$/.test(path)) return null;
  return {
    project,
    fileId,
    path,
    seconds: typeof seconds === 'number' && Number.isFinite(seconds) ? seconds : null,
    picture: typeof picture === 'string' && picture.startsWith('data:image/jpeg;base64,') ? picture : null,
  };
}

/** The draft from what the browser kept. Anything that is not one, or is from another version, is an empty one. */
export function readDraft(kept: string | null): Draft {
  try {
    const found = JSON.parse(kept ?? 'null') as Partial<Draft> | null;
    if (!found || typeof found !== 'object') return EMPTY;
    const text = (value: unknown) => (typeof value === 'string' ? value : null);
    return { step: STEPS.find((step) => step === found.step) ?? 'style', theme: styleNamed(found.theme), look: text(found.look), letters: text(found.letters), captions: text(found.captions), take: takeFrom(found.take) };
  } catch {
    return EMPTY;
  }
}
export const loadDraft = () => readDraft(localStorage.getItem(KEY));
export const keepDraft = (draft: Draft) => (draft.theme || draft.take ? localStorage.setItem(KEY, JSON.stringify(draft)) : localStorage.removeItem(KEY));
export const dropDraft = () => localStorage.removeItem(KEY);

/** Whether a project still only holds a recording: Claude has written nothing in it, and the choices may be put there. */
export const untouched = (project: Pick<ProjectSummary, 'title' | 'madeAt' | 'approval'>) => project.title === null && project.madeAt === null && project.approval.state !== 'approved';
/** Whether a project in the list is the draft's own, to be offered as a video to go on with and not as one of the videos. */
export const isBegun = (project: ProjectSummary, draft: Draft | null | undefined) => project.name === draft?.take?.project && untouched(project);

/** The headings a theme offers, and of a theme with several looks only those that suit the look chosen. */
export const lettersFor = (fonts: LibraryItem[], look: string | null) =>
  fonts.filter((font) => typeof font.extra?.with === 'string' && (!look || !Array.isArray(font.extra.variants) || font.extra.variants.includes(look)));

/** The plain words a face is picked by; its own name when it has none. */
export const labelOf = (font: LibraryItem) => (typeof font.extra?.label === 'string' ? font.extra.label : font.name);

/** The questions in order. A theme with one look is not asked about its kind, and one with no letters to choose from not about them. */
export const stepsOf = ({ looks, letters }: { looks: number; letters: number }): Step[] => STEPS.filter((step) => (step !== 'kind' || looks > 1) && (step !== 'letters' || letters > 1));

/** What the storyboard says of the choices: Claude finds them there and builds on them. */
export const lookOfVideo = ({ theme, look, font, captions }: { theme: string; look: string | null; font: LibraryItem | null; captions: string }) => ({
  theme,
  ...(look ? { variant: look } : {}),
  ...(font ? { style: { fonts: { display: font.name, text: String(font.extra?.with) } } } : {}),
  captions,
});

/** What Claude is asked for. In English, as every request is; the names in it are the library's own. */
export const firstVersionRequest = (project: string, take: string, chosen: ReturnType<typeof lookOfVideo>) =>
  [
    `Make the first version of my video "${project}" in PosteAhora Studio, from the recording of me talking that I uploaded: ${take}`,
    `I have chosen how it looks, and the project's storyboard says it already: ${JSON.stringify(chosen)}. Keep all of it as it is when you write the storyboard, and take pieces, transitions and captions of this theme${chosen.variant ? ` and its look "${chosen.variant}"` : ''} only.`,
    'Read the playbook edit-talking-head first (contentskills_get_skill) and follow it one step at a time: cut the recording, decide the moves, write the storyboard, look at it.',
    'Then send me the link and stop: I look at it and approve it in the studio.',
  ].join('\n');
