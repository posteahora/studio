import { lookup } from 'node:dns/promises';
import { BlockList, isIP } from 'node:net';

// The same ranges as the pipeline's own guard (pipeline/net-guard.mjs): change both together.
const privateV4 = new BlockList();
for (const [base, bits] of [
  ['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12],
  ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 4], ['240.0.0.0', 4],
  ['168.63.129.16', 32], // Azure's own service, reached from inside a machine there
  ['192.0.2.0', 24], ['198.51.100.0', 24], ['203.0.113.0', 24], ['192.88.99.0', 24], // for examples, and an old IPv6 relay
] as const) privateV4.addSubnet(base, bits, 'ipv4');
// The only IPv6 range the public internet uses, and the parts of it that carry an IPv4 address or are for examples.
const publicV6 = new BlockList();
publicV6.addSubnet('2000::', 3, 'ipv6');
const tunnelV6 = new BlockList();
for (const [base, bits] of [['2001::', 32], ['2001:db8::', 32], ['2002::', 16]] as const) tunnelV6.addSubnet(base, bits, 'ipv6');

/** The IPv4 address inside an IPv4-mapped IPv6 one, however it is written ("::ffff:10.0.0.1", "::ffff:a00:1"), or null. */
function mappedV4(address: string): string | null {
  const match = /^\[::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})\]$/.exec(new URL(`http://[${address}]/`).hostname);
  if (!match) return null;
  const high = parseInt(match[1]!, 16);
  const low = parseInt(match[2]!, 16);
  return [high >> 8, high & 255, low >> 8, low & 255].join('.');
}

/** Addresses that belong to this machine or a private network, never to a public site. */
export function isPrivateAddress(address: string): boolean {
  const version = isIP(address);
  if (version === 4) return privateV4.check(address, 'ipv4');
  if (version !== 6 || address.includes('%')) return true; // "%" names a network card: always a local address
  const inside = mappedV4(address);
  if (inside) return isPrivateAddress(inside);
  return !publicV6.check(address, 'ipv6') || tunnelV6.check(address, 'ipv6');
}

/**
 * Whether a worker may open this address: http or https, on the usual ports,
 * with a host name that resolves only to public addresses. A first line of
 * defence; the workers' network should also deny private ranges, because a
 * host name can resolve differently the second time it is asked.
 */
export async function isPublicUrl(raw: string): Promise<boolean> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return false;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
  if (url.username || url.password) return false;
  if (url.port && url.port !== '80' && url.port !== '443') return false;
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (isIP(host)) return !isPrivateAddress(host);
  if (!host.includes('.') || host.endsWith('.local') || host.endsWith('.internal') || host.endsWith('.localhost')) return false;
  try {
    const addresses = await lookup(host, { all: true });
    return addresses.length > 0 && addresses.every((entry) => !isPrivateAddress(entry.address));
  } catch {
    return false;
  }
}
