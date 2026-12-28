import { useRouter } from 'next/navigation';
import { handToAgent } from '@/lib/hand-to-agent';
import { useT, type Translate } from '@/lib/i18n';
import { canPublishHere } from '@/lib/publish';
import type { Mark } from '@contentskills/api-schema';

/**
 * What the open-source editor hands an agent for "Fix Now", "Apply now" and
 * "Make a new version" (once segmentPrompt and applyPrompt in dashboard/serve.mjs),
 * in the hosted service's terms. The agent is whichever one the user has
 * connected, so the request is copied for them to paste into its chat: nothing
 * here starts an agent.
 */
export function noteRequest(project: string, mark: Pick<Mark, 'id' | 'section' | 'start' | 'end' | 'note' | 'shots'>, footage: boolean): string {
  const where = mark.section ? `section "${mark.section}" (${mark.start.toFixed(2)}–${mark.end.toFixed(2)} s)` : `${mark.start.toFixed(2)}–${mark.end.toFixed(2)} s`;
  return [
    `Apply my video note ${mark.id} on the PosteAhora Studio project "${project}", and only that note.`,
    `It is on ${where}: "${mark.note}".`,
    mark.shots.length ? `Open my screenshots first (contentskills_list_files with prefix "review-shots/"): ${mark.shots.join(', ')}.` : '',
    `Read the project and the note (contentskills_get_project, contentskills_list_notes) to see what is on screen there.`,
    footage && mark.section
      ? `Change only this section's storyboard entries, save the storyboard, then re-make only this section: contentskills_start_job with kind "patch", section "${mark.section}", marks ["${mark.id}"] and a label of a few words on what changed. Do not start a full make.`
      : `Change only what the note asks, save the storyboard, then re-make the video (contentskills_start_job with kind "make").`,
    `Look at the result and fix it if it is wrong.`,
    `Finish with contentskills_update_note: status "done" and a reply saying what you changed.`,
  ]
    .filter(Boolean)
    .join(' ');
}

/** "Send notes to my agent" in the editor: every note that is waiting, named, in one request. */
export const allNotesRequest = (project: string, ids: string[], footage: boolean) =>
  [
    `Apply my video notes on the PosteAhora Studio project "${project}": ${ids.join(', ')}, and only those.`,
    `Read them with contentskills_list_notes (each says its section and time, and may have screenshots under "review-shots/"), and the project with contentskills_get_project.`,
    `Change only what the notes ask and save the storyboard once.`,
    footage
      ? `Then re-make only the sections that changed, one after another: contentskills_start_job with kind "patch", the section, the ids of its notes in marks and a label of a few words on what changed. Start a full make (kind "make") only when a note is about the whole video or most sections changed.`
      : `Then start a make (contentskills_start_job with kind "make"; the current video is kept as an earlier version).`,
    `Look at the result, follow the quality-check skill and fix what is wrong.`,
    `Finish by marking each note done with contentskills_update_note and a reply saying what you changed.`,
  ].join(' ');

/** "Send my notes to my agent" on the storyboard page (storyboard.js): the open notes on scenes, before the video is made. */
export const storyboardNotesRequest = (project: string) =>
  [
    `Apply my storyboard notes on the PosteAhora Studio project "${project}".`,
    `List them with contentskills_list_notes (status "open"); each is on one scene.`,
    `A note with "idea" is a ready choice I picked: put the "change" of that entry of the storyboard's "ideas" into that section, in the colour the note names if it names one, and give its plan beat the idea's "why".`,
    `Then replace the section's ideas with an idea "before" that holds what the section had until now, so I can go back, and up to 3 new ones. If the check says there are too many moves, keep the ones I picked, take out weaker ones and tell me which.`,
    `Change only what each note asks, save the storyboard with contentskills_save_storyboard, and redraw the scenes (contentskills_start_job with kind "stills", or "frames" for a talking-head video, and again with mode "ideas" when it has ideas).`,
    `Mark each note done with contentskills_update_note and a reply saying what you changed, then stop and wait for my approval.`,
  ].join(' ');

/** "Get ideas" and, on one scene, "More ideas": pictures to choose from, for someone who does not know what to ask for. */
export const ideasRequest = (project: string, section?: string) =>
  [
    `On the PosteAhora Studio project "${project}", suggest ${section ? `new ideas for section "${section}", different from the ones it has` : 'ideas for how each moment could look'}, for me to choose from.`,
    `Read "Ideas" in step 3 of the playbook edit-talking-head (contentskills_get_skill_file, "steps/3-storyboard.md") and the project (contentskills_get_project).`,
    `Write them into the storyboard's "ideas"${section ? ', keep the ideas of the other sections,' : ''} and change nothing else in it. Save it with contentskills_save_storyboard.`,
    `Draw them with contentskills_start_job (kind "frames", mode "ideas"), look at the pictures and fix any that is wrong. Then stop: I choose on the page.`,
  ].join(' ');

/** "Publish": the finished video to the user's own accounts, through the PosteAhora connector they added to Claude. */
export const publishRequest = (project: string) =>
  [
    `Publish my finished video "${project}" from PosteAhora Studio with PosteAhora.`,
    'Follow the post-scheduler playbook (contentskills_get_skill).',
    'Show me my PosteAhora accounts and ask which ones to use, write a caption for each network, and suggest a time.',
    'Post or schedule only after I say yes to the final text, the accounts and the time.',
  ].join('\n');

export const publishVideo = (project: string, title: string, t: Translate) =>
  handToAgent(publishRequest(project), t('Publish “{title}”', { title }), t('Claude writes the captions and posts through PosteAhora. It asks you before anything goes out.'));

/** What "Publish" does: opens the studio's own page for it on the user's computer, and hands it to their agent in a hosted studio. */
export function usePublish() {
  const t = useT();
  const router = useRouter();
  return (project: string, title: string) => (canPublishHere() ? router.push(`/publish/${project}`) : void publishVideo(project, title, t));
}

export { handToAgent };
