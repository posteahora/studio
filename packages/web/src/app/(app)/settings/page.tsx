import { Settings } from './settings';
import { pageTitle } from '@/lib/i18n/server';

export const generateMetadata = () => pageTitle('Settings');

export default function SettingsPage() {
  return <Settings />;
}
