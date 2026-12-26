import { connection } from 'next/server';
import { mcpAddress } from '@/lib/mcp-address';
import { Connections } from './connections';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Connections');

export default async function ConnectionsPage() {
  await connection();
  const mcp = mcpAddress();
  return <Connections mcpUrl={'url' in mcp ? mcp.url : null} mcpProblem={'problem' in mcp ? mcp.problem : null} />;
}
