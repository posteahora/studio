// What the studio asks of the computer itself, outside any page: a window that asks yes or no, and the person's own
// browser. An agent beside the studio can press what is on a page, so the last word before something is published is
// asked where a page's buttons do not reach.
//
// Everything said in the window comes from data (a title, an account's name). It is passed as arguments or as
// environment variables of a fixed script, never written into the script.
import { spawn } from 'node:child_process';

export interface Question {
  title: string;
  text: string;
  yes: string;
  no: string;
}
export type Answer = 'yes' | 'no' | 'unavailable';
export type Ask = (question: Question) => Promise<Answer>;

/** Unanswered for this long is a no. */
const SECONDS = 120;

const MAC = [
  'on run argv',
  'activate',
  'set answer to display dialog (item 2 of argv) with title (item 1 of argv) buttons {item 3 of argv, item 4 of argv} default button 1 cancel button 1 with icon note giving up after ((item 5 of argv) as integer)',
  'if gave up of answer then return "no"',
  'if button returned of answer is (item 4 of argv) then return "yes"',
  'return "no"',
  'end run',
];
// 1: OK and Cancel, which no letter key presses (Yes and No would take a Y typed elsewhere). 32: a question mark. 256: Cancel
// is the default. 4096: above the other windows. The answer 1 is OK.
const WINDOWS = `$a = (New-Object -ComObject WScript.Shell).Popup($env:STUDIO_TEXT, ${SECONDS}, $env:STUDIO_TITLE, 4385); if ($a -eq 1) { 'yes' } else { 'no' }`;

interface Command {
  file: string;
  args: string[];
  env?: Record<string, string>;
  /** Whether it was a yes. */
  said: (code: number | null, out: string) => boolean;
}

/** The commands to try on this kind of computer, best first. */
export function windowCommands({ title, text, yes, no }: Question, platform: NodeJS.Platform = process.platform): Command[] {
  const words = (_code: number | null, out: string) => out.trim() === 'yes';
  if (platform === 'darwin') return [{ file: '/usr/bin/osascript', args: [...MAC.flatMap((line) => ['-e', line]), title, text, no, yes, String(SECONDS)], said: words }];
  if (platform === 'win32') return [{ file: 'powershell.exe', args: ['-NoProfile', '-NonInteractive', '-Command', WINDOWS], env: { STUDIO_TITLE: title, STUDIO_TEXT: text }, said: words }];
  const ok = (code: number | null) => code === 0;
  // Both read \n and the like in a text as the character it stands for.
  const [heading, body] = [title, text].map((words) => words.replaceAll('\\', '\\\\')) as [string, string];
  return [
    { file: 'zenity', args: ['--question', '--no-markup', '--default-cancel', '--width=420', `--timeout=${SECONDS}`, `--title=${heading}`, `--text=${body}`, `--ok-label=${yes}`, `--cancel-label=${no}`], said: ok },
    { file: 'kdialog', args: [`--title=${heading}`, `--yes-label=${yes}`, `--no-label=${no}`, '--warningyesno', body.replaceAll('<', '‹')], said: ok },
  ];
}

const run = (command: Command) =>
  new Promise<Answer>((done) => {
    const child = spawn(command.file, command.args, { env: { ...process.env, ...command.env }, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
    let out = '';
    let wrong = '';
    const timer = setTimeout(() => child.kill('SIGTERM'), (SECONDS + 5) * 1000);
    child.stdout.on('data', (chunk: Buffer) => (out += chunk.toString('utf8')));
    child.stderr.on('data', (chunk: Buffer) => (wrong = (wrong + chunk.toString('utf8')).slice(-500)));
    child.on('error', () => {
      clearTimeout(timer);
      done('unavailable');
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      if (command.said(code, out)) return done('yes');
      // The window never came up: no screen to show it on, or not allowed to. On a Mac, pressing Cancel is error -128.
      const failed = code !== 0 && out === '' && /cannot open display|unable to init|could not connect|no user interaction|-1713|-10810/i.test(wrong);
      done(failed ? 'unavailable' : 'no');
    });
  });

/** Asks the person in a window of their computer. Only pressing the yes button is a yes. */
export const askOnComputer: Ask = async (question) => {
  for (const command of windowCommands(question)) {
    const answer = await run(command);
    if (answer !== 'unavailable') return answer;
  }
  return 'unavailable';
};

/** Opens a web page in the person's own browser, where they are signed in to things and nothing is kept from loading. */
export function openInBrowser(address: string): void {
  const { protocol, href } = new URL(address);
  if (protocol !== 'https:') throw new Error('Only https pages are opened.');
  const [file, args] =
    process.platform === 'darwin' ? (['/usr/bin/open', [href]] as const) : process.platform === 'win32' ? (['rundll32.exe', ['url.dll,FileProtocolHandler', href]] as const) : (['xdg-open', [href]] as const);
  const child = spawn(file, [...args], { stdio: 'ignore', detached: true });
  child.on('error', () => undefined);
  child.unref();
}
