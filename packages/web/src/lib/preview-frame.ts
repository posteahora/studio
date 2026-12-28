import { env } from './env';

/**
 * How a page of the preview service is shown in a frame, and how it is talked to.
 *
 * Hosted, the preview has an address of its own, which is what keeps the pieces it runs away from this app. On a
 * person's own computer it shares this app's address, so the sandbox does that instead: the page runs with no origin
 * ("null" is what its messages say), and the frame it came from is what tells it apart.
 */
const sandboxed = () => Boolean(env.localToken);

export const previewFrame = {
  /** Spread on the <iframe>. */
  get attributes(): { sandbox?: string } {
    return sandboxed() ? { sandbox: 'allow-scripts' } : {};
  },
  /** For `allow`: a page with no origin has to be named as any. */
  get autoplay() {
    return sandboxed() ? 'autoplay *' : 'autoplay';
  },
  /** Whether a message came from the page in this frame. */
  sent(event: MessageEvent, frame: HTMLIFrameElement | null) {
    return frame !== null && event.source === frame.contentWindow && event.origin === (sandboxed() ? 'null' : env.previewUrl ? new URL(env.previewUrl).origin : '');
  },
  tell(frame: HTMLIFrameElement | null, message: Record<string, unknown>) {
    if (env.previewUrl) frame?.contentWindow?.postMessage(message, sandboxed() ? '*' : new URL(env.previewUrl).origin);
  },
};
