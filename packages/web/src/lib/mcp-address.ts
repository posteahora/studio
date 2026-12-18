/**
 * The address agents connect to (MCP_URL, then /mcp), or why this site has none.
 *
 * It is read when the page is opened, not when the app is built: a host may keep MCP_URL where a build cannot read it.
 * Vercel stores a production variable as a Secret by default, and a build made in CI with `vercel pull` and
 * `vercel build` is given the placeholder "[SENSITIVE]" instead of its value; the running site is given the value.
 */
export function mcpAddress(): { url: string } | { problem: string } {
  const base = (process.env.MCP_URL ?? 'http://localhost:3302').trim().replace(/\/+$/, '');
  let parsed: URL | null = null;
  try {
    parsed = new URL(base);
  } catch {
    // not an address at all, such as a placeholder
  }
  if (!parsed || (parsed.protocol !== 'https:' && parsed.protocol !== 'http:')) {
    return {
      problem: `MCP_URL is ${JSON.stringify(base.slice(0, 60))}, which is not an http(s) address. Set it to this site's MCP server, for example https://mcp.example.com (see env.example).`,
    };
  }
  return { url: `${base}/mcp` };
}
