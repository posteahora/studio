import { brandTools } from './brand.tools';
import { libraryTools } from './library.tools';
import { addFile } from './local.tools';
import { mediaTools } from './media.tools';
import { projectTools } from './project.tools';
import { renderTools } from './render.tools';
import { reviewTools } from './review.tools';
import { skillTools } from './skill.tools';
import type { Tool } from './tool';
import { whoami } from './whoami.tool';

/** Every tool the server offers. Add new tools here. */
export const tools = [whoami, ...libraryTools, ...brandTools, ...projectTools, ...renderTools, ...mediaTools, ...reviewTools, ...skillTools] as Tool[];

/** What the studio offers besides on a person's own computer. Never listed by a hosted service. */
export const localTools = [addFile] as unknown as Tool[];
export { isPosteAhoraUpload } from './media.tools';
