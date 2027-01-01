import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import {
  CallToolRequestSchema,
  GetPromptRequestSchema,
  ListPromptsRequestSchema,
  ListToolsRequestSchema,
  type CallToolResult,
} from '@modelcontextprotocol/sdk/types.js';
import { Value } from 'typebox/value';
import { prefaceFor } from './tools/skill.tools';
import { ToolError, type Tool, type ToolContext } from './tools/tool';

export const SERVER_INFO = { name: 'posteahora-studio', version: '0.0.0' };

/** Sent to every client on connect: how the tools fit together. */
export const INSTRUCTIONS = `PosteAhora Studio makes short vertical videos (1080x1920) from a storyboard.

Before the first video in a conversation, read the playbook for it with contentskills_get_skill:
- a recorded clip of someone talking: "edit-talking-head". It is short, and each of its steps is a page you fetch when you reach it. Do not read the other video playbooks first; their rules are for videos without footage.
- a topic or a script: "make-video" and "video-rules" (the visual plan, pacing, variety, the safe zone).

How to work:
1. Choose a theme: contentskills_list_themes, then contentskills_get_theme for its rules and categories. The user may have their own themes; create one with contentskills_create_theme when they want a brand look.
2. Find what the theme offers with contentskills_list_library_items. A storyboard may only name pieces, effects, transitions, captions and sounds that exist there or in the "shared" collection.
3. Write the visual plan first (one beat per idea: what is said, the idea, the picture that explains it), then the storyboard.
4. Save with contentskills_create_project or contentskills_save_storyboard. Fix every problem it reports and save again.
5. Media from the user's computer (pictures, clips, a raw take) goes in with contentskills_create_upload_url, or with contentskills_add_file where it is offered. Nothing else touches their files.
6. To check the look before asking for approval, run contentskills_start_job with "stills" or "sketch" and look at the pictures it returns.
7. When the storyboard is valid, send the user the review link and stop. In Claude Code, call contentskills_wait_for_user then: it ends when they press a button on that page. Only the user can approve a storyboard, in the web app. Never claim it is approved unless the tool result says so.
8. After the user has looked, read their notes with contentskills_list_notes, make each change, and answer each note with contentskills_update_note. "Look at my changes in Studio", in any language, means this: the project is the one of this conversation, or the one with open notes. "Open my Studio" means the studio on their computer: give them its address, and if it does not answer and you can run commands in its folder, start it (npm start).
9. Read contentskills_get_settings before the first storyboard: it holds who the user is on screen and their style.
10. For writing (a brand brief, a post, hooks, repurposing), list the playbooks with contentskills_list_skills and follow the one that fits.
11. Once it is approved, contentskills_start_job with "make" renders the video. Follow it with contentskills_get_job until it finishes, then send the user to the project page to watch it.
12. When the user wants the video out ("publish it", "post it on Friday"), read the playbook "post-scheduler": it goes through the PosteAhora connector. Nothing is uploaded, posted or scheduled before the user has said yes to that exact post in the conversation. Not connected: the playbook has the steps, and the user can always download the video instead.
13. Other services the user connected to you can give a video footage (Higgsfield), a natural voice (ElevenLabs) or an avatar (HeyGen). They spend the user's credits: say what you want to make and what it costs, and wait for a yes. Bring a result in with contentskills_import_media. The rules are under "Connected services" in "video-rules".
14. The built-in voice speaks English, Spanish and Brazilian Portuguese: set "voice": {"language": "es"} or {"language": "pt"} in the storyboard for the last two (voices: es ef_dora, em_alex, em_santa; pt pf_dora, pm_alex, pm_santa). They sound a little less natural than the English one, so mention ElevenLabs as the option for a more natural read. For any other language, agree on the voice with the user before writing the script: ElevenLabs, or their own recording.`;

const fail = (message: string): CallToolResult => ({
  isError: true,
  content: [{ type: 'text', text: message }],
});

/**
 * Builds an MCP server for one request. Tool input schemas are the TypeBox
 * schemas themselves (TypeBox is JSON Schema), so nothing is declared twice.
 */
export function createMcpServer(tools: Tool[], context: ToolContext, onError: (error: unknown, tool: string) => void) {
  const server = new Server(SERVER_INFO, { capabilities: { tools: {}, prompts: {} }, instructions: INSTRUCTIONS });
  const byName = new Map(tools.map((tool) => [tool.name, tool]));

  server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: tools.map((tool) => ({
      name: tool.name,
      title: tool.title,
      description: tool.description,
      inputSchema: tool.input as unknown as { type: 'object' },
      annotations: {
        title: tool.title,
        readOnlyHint: tool.readOnly,
        destructiveHint: tool.destructive === true,
        openWorldHint: false,
      },
    })),
  }));

  // The writing skills, offered as prompts so a client can show them as commands.
  server.setRequestHandler(ListPromptsRequestSchema, async () => {
    const listed = await context.api.library.listSkills();
    if (!listed.ok) throw new Error(listed.error.message);
    return {
      prompts: listed.data.skills.map((skill) => ({
        name: skill.id,
        description: skill.description.slice(0, 300),
        arguments: skill.argumentHint ? [{ name: 'request', description: skill.argumentHint, required: false }] : [],
      })),
    };
  });

  server.setRequestHandler(GetPromptRequestSchema, async (request) => {
    const skill = await context.api.library.getSkill({ params: { id: request.params.name } });
    if (!skill.ok) throw new Error(skill.error.message);
    const asked = request.params.arguments?.request;
    return {
      description: skill.data.description,
      messages: [{ role: 'user' as const, content: { type: 'text' as const, text: `${prefaceFor(skill.data.kind, skill.data.id, skill.data.ported)}${skill.data.body}${asked ? `\n\nThe request: ${asked}` : ''}` } }],
    };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request, extra): Promise<CallToolResult> => {
    const tool = byName.get(request.params.name);
    if (!tool) return fail(`There is no tool named "${request.params.name}".`);

    const input = request.params.arguments ?? {};
    if (!Value.Check(tool.input, input)) {
      const problems = [...Value.Errors(tool.input, input)]
        .slice(0, 5)
        .map((issue) => `${issue.instancePath || '(input)'} ${issue.message}`);
      return fail(`The input for ${tool.name} is not valid: ${problems.join('; ')}`);
    }

    try {
      const progressToken = request.params._meta?.progressToken;
      let told = 0;
      const alive = progressToken === undefined ? null : () => extra.sendNotification({ method: 'notifications/progress', params: { progressToken, progress: ++told } });
      const output = await tool.run(input, context, { signal: extra.signal, alive });
      return { content: [{ type: 'text', text: JSON.stringify(output, null, 2) }] };
    } catch (error) {
      if (error instanceof ToolError) return fail(error.message);
      onError(error, tool.name);
      return fail(`${tool.name} failed unexpectedly. Try again.`);
    }
  });

  return server;
}
