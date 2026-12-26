import { Studio } from './studio';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Brand and posts');

export default function StudioPage() {
  return <Studio />;
}
