import { Projects } from './projects/projects';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('My videos');

export default function HomePage() {
  return <Projects />;
}
