import type { Storyboard, Timeline } from './timeline.js';

export interface Section {
  id: string;
  title: string;
  job: string;
  shots?: string[];
  start: number;
  end: number;
  derived: boolean;
}

export function secs(t: number): string;
export function checkSections(storyboard: Storyboard): string[];
export function sectionsOf(storyboard: Storyboard, options?: { words?: unknown[]; timeline?: Timeline | null }): Section[];
export interface Lane {
  id: string;
  label: string;
  items: { start: number; end: number; label: string; detail?: string; at?: number; point?: boolean; hidden?: boolean }[];
}
export function lanesOf(storyboard: Storyboard, timeline: Timeline): Lane[];
export function sectionAt(sections: Section[], t: number): Section | undefined;
export function touching(sections: Section[], start: number, end: number): Section[];

/** A move of a talking-head edit: when it lands and what lands. */
export function editMoves(storyboard: Storyboard): { at: number; names: string[] }[];
export const ROOM: number;
export function mostMoves(storyboard: Storyboard): number;

/** Another way one section could look, which the user can choose on the storyboard page. */
export interface Idea {
  section: string;
  id: string;
  title: string;
  why: string;
  suggested?: boolean;
  colors?: { name: string; hex: string }[];
  change: Record<string, Record<string, unknown>[]>;
}
export const IDEAS_PER_SECTION: number;
export const BEFORE: string;
export function withIdea(storyboard: Storyboard, section: Pick<Section, 'start' | 'end'>, idea: Pick<Idea, 'change'>): Storyboard;
export function ideasOf(storyboard: Storyboard): { section: Section; idea: Idea }[];
export function movesWith(storyboard: Storyboard, chosen: { section: Pick<Section, 'start' | 'end'>; idea: Pick<Idea, 'change'> }[]): { moves: number; most: number };
export function checkIdeas(
  storyboard: Storyboard,
  judge: (tried: Storyboard, full: boolean) => string[],
  hidden?: (list: string, entry: Record<string, any>) => boolean,
): string[];
