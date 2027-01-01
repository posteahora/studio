import { Type } from 'typebox';
import { ToolError } from './tool';

/** The headings of a playbook, outside its code blocks. */
export function headingsOf(body: string) {
  let fenced = false;
  return body.split('\n').flatMap((text, line) => {
    if (text.startsWith('```')) fenced = !fenced;
    const heading = fenced ? null : /^(#{2,4})\s+(.+?)\s*$/.exec(text);
    return heading ? [{ line, level: heading[1]!.length, title: heading[2]! }] : [];
  });
}

/** The most one answer may hold. Codex cuts the middle out of a tool result over about 40,000 bytes (10,000 tokens); this leaves room for the rest of the answer. */
const PART_BYTES = 34_000;
/** A text’s size in the answer a client reads: JSON inside JSON, so each quote and line break takes several bytes. */
const sizeOf = (text: string) => Buffer.byteLength(JSON.stringify(JSON.stringify(text)));

/** Splits a long text into parts of at most PART_BYTES, before a heading where there is one, else at an empty line. Joined with line breaks they are the text again. */
export function textParts(text: string): string[] {
  const parts: string[] = [];
  let lines = text.split('\n');
  while (sizeOf(lines.join('\n')) > PART_BYTES) {
    let fits = 0;
    for (let size = 0; fits < lines.length && size + sizeOf(lines[fits]!) <= PART_BYTES; fits++) size += sizeOf(lines[fits]!);
    fits = Math.max(fits, 1);
    // A heading or empty line in the first half would make a needlessly small part.
    const late = (line: number) => line > fits / 2 && line <= fits;
    const heading = headingsOf(lines.join('\n')).map(({ line }) => line).filter(late).at(-1);
    const gap = lines.findLastIndex((line, index) => line.trim() === '' && late(index));
    const end = heading ?? (gap > 0 ? gap : fits);
    parts.push(lines.slice(0, end).join('\n'));
    lines = lines.slice(end);
  }
  return [...parts, lines.join('\n')];
}

/** Splits a list into parts of at most PART_BYTES, in order. */
export function listParts<T>(items: T[]): T[][] {
  const parts: T[][] = [[]];
  let size = 0;
  for (const item of items) {
    const bytes = sizeOf(JSON.stringify(item, null, 2));
    if (size + bytes > PART_BYTES && parts.at(-1)!.length > 0) {
      parts.push([]);
      size = 0;
    }
    parts.at(-1)!.push(item);
    size += bytes;
  }
  return parts;
}

/** The input that asks for a later part. */
export const part = Type.Optional(Type.Integer({ minimum: 1, description: 'Which part of a long answer to return; the answer says how many there are. Default 1.' }));

/** One of the parts, with how to get the next one when it is not the last. An answer that fits in one says nothing about parts. */
export function pickPart<T>(parts: T[], wanted: number | undefined, what: string) {
  const number = wanted ?? 1;
  const found = parts[number - 1];
  if (found === undefined) throw new ToolError(`${what} has ${parts.length} ${parts.length === 1 ? 'part' : 'parts'}; there is no part ${number}.`);
  if (parts.length === 1) return { found, about: {} };
  const next = number < parts.length ? `This is part ${number} of ${parts.length}. Read the rest before you act on it: the same call with "part": ${number + 1}.` : `This is the last of ${parts.length} parts.`;
  return { found, about: { part: number, parts: parts.length, next } };
}
