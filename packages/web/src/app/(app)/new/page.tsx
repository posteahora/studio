import { Start } from './start';
import { styleNamed } from './start-plan';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('New video');

export default async function NewVideoPage({ searchParams }: { searchParams: Promise<{ style?: string | string[]; look?: string | string[] }> }) {
  const { style, look } = await searchParams;
  return <Start style={styleNamed(style)} look={styleNamed(look)} />;
}
