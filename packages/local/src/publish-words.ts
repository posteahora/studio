// The words of the window that asks before anything is published, in the interface's languages.
//
// Titles, names and texts can be written by an agent, so the window is laid out against them: what will happen comes
// first, everything written by somebody is shown on one line without what cannot be seen, and all of it is shown. A
// text too long for one window is asked about in several.
import type { Question } from './computer';

export type Language = 'en' | 'es' | 'pt';

interface Asked {
  /** The project's own name, and when its video was made: a title alone could belong to another one. */
  project: string;
  madeAt: Date;
  accounts: { platform: string; name: string; handle: string }[];
  text: string;
  /** Texts of their own, by network. */
  texts: Record<string, string>;
  /** The title YouTube shows; null when YouTube is not chosen. */
  title: string | null;
  at: string | null;
  everyone: boolean;
  forChildren: boolean;
}

const WORDS = {
  en: {
    locale: 'en-GB', now: 'Publish this video now?', later: 'Schedule this video for {when}?', publish: 'Publish', schedule: 'Schedule', cancel: 'Cancel', next: 'Read on', video: 'Video', made: 'made', where: 'Where', text: 'Text', none: 'no text', title: 'Title on YouTube',
    everyone: 'Everyone will see it.', onlyMe: 'On {networks} only you will see it.', othersSee: 'Everyone will see it on {networks}.', children: 'YouTube: made for children.', move: 'Change the time to {when}?', before: 'Now planned for', change: 'Change the time',
  },
  es: {
    locale: 'es', now: '¿Publicar este video ahora?', later: '¿Programar este video para el {when}?', publish: 'Publicar', schedule: 'Programar', cancel: 'Cancelar', next: 'Seguir leyendo', video: 'Video', made: 'hecho el', where: 'Dónde', text: 'Texto', none: 'sin texto', title: 'Título en YouTube',
    everyone: 'Lo verá todo el mundo.', onlyMe: 'En {networks} solo lo verás tú.', othersSee: 'En {networks} lo verá todo el mundo.', children: 'YouTube: hecho para niños.', move: '¿Cambiar la hora al {when}?', before: 'Ahora está programado para el', change: 'Cambiar la hora',
  },
  pt: {
    locale: 'pt-BR', now: 'Publicar este vídeo agora?', later: 'Agendar este vídeo para {when}?', publish: 'Publicar', schedule: 'Agendar', cancel: 'Cancelar', next: 'Continuar lendo', video: 'Vídeo', made: 'feito em', where: 'Onde', text: 'Texto', none: 'sem texto', title: 'Título no YouTube',
    everyone: 'Todo mundo vai ver.', onlyMe: 'No {networks} só você vai ver.', othersSee: 'No {networks} todo mundo vai ver.', children: 'YouTube: feito para crianças.', move: 'Mudar o horário para {when}?', before: 'Agora está agendado para', change: 'Mudar o horário',
  },
} as const;

/** The networks that ask who may see a video. */
const ASKS_WHO = new Set(['tiktok', 'youtube']);
/** What fits in a window on a small screen. */
const SHOWN = 700;

/** A text without what makes it read otherwise than it is: characters that turn its direction, and hidden ones. */
export const honest = (text: string) => text.replace(/[\u061c\u200b\u200e\u200f\u202a-\u202e\u2060-\u206f\ufeff\u{e0000}-\u{e007f}]+/gu, '');

/** Text on one line, without what is there and cannot be seen (control, direction, zero-width and blank characters). */
export const visible = (text: string) =>
  text
    .replace(/[\p{Cf}\p{Cn}\p{Co}\p{Cs}\p{Variation_Selector}\u115f\u1160\u3164\uffa0]+/gu, '')
    .replace(/[\p{Cc}\p{Z}\u2800]+/gu, ' ')
    // Marks piled on one letter would be drawn over the lines above it.
    .replace(/(\p{M}{4})\p{M}+/gu, '$1')
    .trim();

export function windowWords(language: Language) {
  const words = WORDS[language];
  const when = (at: string | Date, year = false) => new Intl.DateTimeFormat(words.locale, { ...(year ? {} : { weekday: 'long' }), day: 'numeric', month: 'long', ...(new Date(at).getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }), hour: '2-digit', minute: '2-digit' }).format(new Date(at));
  const list = (names: string[]) => new Intl.ListFormat(words.locale, { type: 'conjunction' }).format([...new Set(names)]);
  const places = (accounts: Asked['accounts']) => `${words.where}: ${accounts.map((account) => (visible(account.handle) ? `${account.name} (${visible(account.handle)})` : account.name)).join(', ')}`;
  const about = (project: string, madeAt: Date) => `${words.video}: ${visible(project)}, ${words.made} ${when(madeAt, true)}`;
  return {
    /** Every one of these has to be answered with a yes, in order. */
    publish({ project, madeAt, accounts, text, texts, title, at, everyone, forChildren }: Asked): Question[] {
      const hidden = everyone ? [] : accounts.filter((account) => ASKS_WHO.has(account.platform)).map((account) => account.name);
      const open = accounts.map((account) => account.name).filter((name) => !hidden.includes(name));
      const facts = [
        at ? words.later.replace('{when}', () => when(at)) : words.now,
        '',
        about(project, madeAt),
        places(accounts),
        ...(hidden.length === 0 ? [words.everyone] : [words.onlyMe.replace('{networks}', () => list(hidden)), ...(open.length > 0 ? [words.othersSee.replace('{networks}', () => list(open))] : [])]),
        ...(forChildren && accounts.some((account) => account.platform === 'youtube') ? [words.children] : []),
      ];
      const written: string[][] = [
        ...(title === null ? [] : [[words.title, title]]),
        ...(accounts.some((account) => texts[account.platform] === undefined) ? [[words.text, text]] : []),
        ...accounts.flatMap((account, index) => (texts[account.platform] !== undefined && accounts.findIndex((other) => other.platform === account.platform) === index ? [[`${words.text}, ${account.name}`, texts[account.platform]!]] : [])),
      ];
      const pages: string[] = [];
      let page = '';
      for (const [label, text] of written as [string, string][]) {
        const letters = [...visible(text)];
        const parts = Math.max(1, Math.ceil(letters.length / SHOWN));
        for (let at = 0; at < parts; at++) {
          // Every part says what it is, so that no window opens with words that could pass for the studio's own.
          const part = `${label}${parts > 1 ? ` (${at + 1}/${parts})` : ''}: ${letters.length > 0 ? `“${letters.slice(at * SHOWN, (at + 1) * SHOWN).join('')}”` : words.none}`;
          if (page && page.length + part.length > SHOWN * 1.2) {
            pages.push(page);
            page = '';
          }
          page += `${page ? '\n\n' : ''}${part}`;
        }
      }
      pages.push(page);
      return pages.map((part, index) => ({
        title: pages.length > 1 ? `PosteAhora Studio (${index + 1}/${pages.length})` : 'PosteAhora Studio',
        text: [...facts, '', part].join('\n'),
        yes: index < pages.length - 1 ? words.next : at ? words.schedule : words.publish,
        no: words.cancel,
      }));
    },
    move: ({ project, madeAt, accounts, from, at }: { project: string; madeAt: Date; accounts: Asked['accounts']; from: string | null; at: string }): Question => ({
      title: 'PosteAhora Studio',
      text: [words.move.replace('{when}', () => when(at)), '', ...(from ? [`${words.before} ${when(from)}`] : []), about(project, madeAt), places(accounts)].join('\n'),
      yes: words.change,
      no: words.cancel,
    }),
  };
}
