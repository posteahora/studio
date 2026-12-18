import type { Metadata } from 'next';
import { Studio } from './studio';

export const metadata: Metadata = { title: 'Brand and posts' };

export default function StudioPage() {
  return <Studio />;
}
