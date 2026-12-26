import { Library } from './library';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Styles');

export default function LibraryPage() {
  return <Library />;
}
