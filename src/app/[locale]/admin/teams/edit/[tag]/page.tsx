import { EditTeamForm } from '@/components/forms/teams';

export default async function EditTeamPage({ params }: { params: Promise<{ tag: string }> }) {
  const { tag } = await params;
  return <EditTeamForm tag={tag} />;
}
