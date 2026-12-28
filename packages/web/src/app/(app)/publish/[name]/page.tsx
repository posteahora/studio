import { PublishView } from './publish-view';

export default async function PublishPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  return <PublishView name={name} />;
}
