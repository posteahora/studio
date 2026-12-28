import type { Project } from '@contentskills/api-schema';
import { Type } from 'typebox';
import { defineTool, unwrap, type ToolContext } from './tool';

const name = Type.String({
  description: 'Project name: lowercase letters, digits and hyphens, for example "claude-edits".',
});
const storyboard = Type.Record(Type.String(), Type.Unknown(), {
  description:
    'The whole storyboard as JSON. A shot storyboard has "title", "theme" and "shots"; a footage storyboard has "footage", "overlays", "layouts" and so on. ' +
    'Pieces, effects, transitions, captions and sounds must exist in the theme: look them up with contentskills_list_library_items.',
});
const plan = Type.Record(Type.String(), Type.Unknown(), {
  description:
    'The visual plan, written before the storyboard: {"beats": [{"at", "said", "idea", "visual", "kind": talk|text|ui|diagram|chart|object|demo|footage, "piece", "why"}]}. For a talking head every beat that is not "talk" needs "why": what the viewer would miss without the move.',
});

/** Points at one page of the talking-head playbook, at the moment it is needed. */
export const step = (page: string, does: string) => `"steps/${page}.md" of the playbook "edit-talking-head" ${does} (contentskills_get_skill_file).`;

/** What the agent should do next, so it stops for the user's approval instead of pressing on. */
function report(project: Project, context: ToolContext) {
  const reviewUrl = `${context.webUrl}/projects/${project.name}`;
  const { problems, summary } = project.check;
  const footage = project.kind === 'footage';
  let next: string;
  if (problems.length > 0) {
    next = `Fix the ${problems.length} problem(s) listed in "problems" and save the storyboard again.${footage ? ` ${step('3-storyboard', 'has the rules behind them')}` : ''}`;
  } else if (!project.approval.approved) {
    next = `The storyboard is valid but not approved. ${footage ? `If you have not looked at a frame of every move yet, do that first: ${step('4-look', 'says how')} Then send` : 'Send'} the user this link with a short beat-by-beat summary, then stop and wait: ${reviewUrl} . In Claude Code, wait with contentskills_wait_for_user; anywhere else, end your turn. Only the user can approve, on that page; you cannot approve for them.`;
  } else {
    next = 'The storyboard is valid and approved. Make the video with contentskills_start_job, kind "make".';
  }
  return {
    name: project.name,
    title: project.title,
    kind: project.kind,
    theme: project.theme,
    revision: project.revision,
    approval: project.approval.state,
    problems,
    runningOrder: summary,
    reviewUrl,
    next,
  };
}

const listProjects = defineTool({
  name: 'contentskills_list_projects',
  title: 'List projects',
  description: 'Lists the user’s video projects, most recently changed first, with each one’s theme, revision and approval state.',
  input: Type.Object({}, { additionalProperties: false }),
  readOnly: true,
  run: async (_input, { api }) =>
    unwrap(await api.projects.list()).projects.map((project) => ({
      name: project.name,
      title: project.title,
      kind: project.kind,
      theme: project.theme,
      revision: project.revision,
      approval: project.approval.state,
      updatedAt: project.updatedAt,
    })),
});

const createProject = defineTool({
  name: 'contentskills_create_project',
  title: 'Create a project',
  description:
    'Starts a new video project, optionally with its first storyboard and plan. Returns the check result: any problems to fix, or the running order when the storyboard is valid.',
  input: Type.Object({ name, storyboard: Type.Optional(storyboard), plan: Type.Optional(plan) }, { additionalProperties: false }),
  readOnly: false,
  run: async (input, context) => report(unwrap(await context.api.projects.create({ body: { ...input, source: 'mcp' } })), context),
});

const getProject = defineTool({
  name: 'contentskills_get_project',
  title: 'Get a project',
  description:
    'Returns a project’s current storyboard and plan, its revision, the check result and whether the user has approved it. Read this before editing a storyboard, and pass its revision when saving.',
  input: Type.Object({ name }, { additionalProperties: false }),
  readOnly: true,
  run: async (input, context) => {
    const project = unwrap(await context.api.projects.get({ params: { name: input.name } }));
    return { ...report(project, context), storyboard: project.storyboard, plan: project.plan, postText: project.postText };
  },
});

const saveStoryboard = defineTool({
  name: 'contentskills_save_storyboard',
  title: 'Save a storyboard',
  description:
    'Replaces a project’s storyboard (and its plan, when given) and checks it. The save always happens; "problems" lists what must be fixed before the user can approve. ' +
    'Editing a storyboard before the first video withdraws an earlier approval. Pass expectedRevision from contentskills_get_project so a change the user made meanwhile is not overwritten.',
  input: Type.Object(
    {
      name,
      storyboard,
      plan: Type.Optional(plan),
      expectedRevision: Type.Optional(Type.Integer({ description: 'The revision your edit is based on.' })),
    },
    { additionalProperties: false },
  ),
  readOnly: false,
  run: async ({ name: projectName, ...body }, context) =>
    report(unwrap(await context.api.projects.saveStoryboard({ params: { name: projectName }, body: { ...body, source: 'mcp' } })), context),
});

const deleteProject = defineTool({
  name: 'contentskills_delete_project',
  title: 'Delete a project',
  description: 'Permanently deletes a project with its storyboard and history. Ask the user before calling this.',
  input: Type.Object({ name }, { additionalProperties: false }),
  readOnly: false,
  destructive: true,
  run: async (input, { api }) => unwrap(await api.projects.delete({ params: { name: input.name } })),
});

const updateProject = defineTool({
  name: 'contentskills_update_project',
  title: 'Rename or archive a project, or write its post text',
  description: 'Renames a project, or puts it away (archived: true) so it leaves the user’s list of videos without being deleted, or brings it back (archived: false). Only when the user asked. ' +
    '"postText" is what people read under the video when it is published. Write one from the user’s own words once their video is made, in the language they speak in it: the user reads it, changes it and publishes it themselves on the project page. Send null to clear it.',
  input: Type.Object({ name, newName: Type.Optional(Type.String({ description: 'The new name: lowercase letters, digits and hyphens.' })), archived: Type.Optional(Type.Boolean()), postText: Type.Optional(Type.Union([Type.String({ maxLength: 5000 }), Type.Null()])) }, { additionalProperties: false }),
  readOnly: false,
  run: async (input, { api }) => {
    const project = unwrap(await api.projects.update({ params: { name: input.name }, body: { ...(input.newName ? { name: input.newName } : {}), ...(input.archived === undefined ? {} : { archived: input.archived }), ...(input.postText === undefined ? {} : { postText: input.postText }) } }));
    return { name: project.name, archived: Boolean(project.archivedAt), postText: project.postText };
  },
});

const duplicateProject = defineTool({
  name: 'contentskills_duplicate_project',
  title: 'Copy a project',
  description: 'Starts a new project from a copy of another: its storyboard, plan and uploaded files, without its videos, notes or approval. For a variation of a video, or a second take on one.',
  input: Type.Object({ name, newName: Type.String({ description: 'Name of the copy: lowercase letters, digits and hyphens.' }) }, { additionalProperties: false }),
  readOnly: false,
  run: async (input, { api }) => {
    const project = unwrap(await api.projects.duplicate({ params: { name: input.name }, body: { name: input.newName } }));
    return { name: project.name, revision: project.revision, problems: project.check.problems };
  },
});

const ASK_EVERY_MS = 2000;
/** Long enough for a person to look at every moment. A client that cannot be told the tool is alive gives up after five minutes. */
const LONGEST_MS = 3 * 3600_000;
const LONGEST_UNTOLD_MS = 4 * 60_000;

const waitForUser = defineTool({
  name: 'contentskills_wait_for_user',
  title: 'Wait for the user to choose on the page',
  description:
    'Waits until the user presses a button on the project page: "Send to Claude" after choosing changes, or "Make the video", which is their approval. ' +
    'Call it right after you send them the review link, and say in the same message that you are waiting and that they can also just write to you. ' +
    'It ends as soon as they press, or after a few hours. Only for Claude Code (in the Claude app or a terminal), where a long call goes on in the background while you talk to them; in any other app send the link and end your turn. ' +
    'Call it once at a time, and not while you are changing the storyboard.',
  input: Type.Object({ name }, { additionalProperties: false }),
  readOnly: true,
  waits: true,
  run: async (input, { api }, { signal, alive }) => {
    const until = Date.now() + (alive ? LONGEST_MS : LONGEST_UNTOLD_MS);
    for (let asked = 0; Date.now() < until && !signal.aborted; asked++) {
      const { pressed } = unwrap(await api.projects.waitForPress({ params: { name: input.name } }));
      if (pressed === 'changes') {
        return { pressed, next: `They chose what to change. Read it with contentskills_list_notes (status "open"), mark each note "in-progress" with contentskills_update_note, and make those changes: ${step('5-approval', 'says how')} When they are drawn, tell the user in one line and call contentskills_wait_for_user again.` };
      }
      if (pressed === 'video') {
        return { pressed, next: `They approved the storyboard and the video is being made: do not start it again. Follow it with contentskills_get_job, then look at the result before you say it is ready.` };
      }
      if (asked % 10 === 0) await alive?.();
      await new Promise((done) => setTimeout(done, ASK_EVERY_MS));
    }
    return { pressed: null, next: 'They have not pressed anything yet, and that is fine. End your turn without waiting again. They can write to you when they are ready; then read their notes with contentskills_list_notes.' };
  },
});

export const projectTools = [waitForUser, listProjects, createProject, getProject, saveStoryboard, updateProject, duplicateProject, deleteProject];
