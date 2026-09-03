'use client';

import React, { useRef, useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useRouter } from '@/i18n/navigation';
import { AvatarUpload } from '@/components/avatar-upload';
import { Button } from '@/components/ui/button';
import { Field, FieldDescription, FieldGroup, FieldLabel, FieldLegend, FieldSeparator, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { Switch } from '@/components/ui/switch';
import { FileMetadata } from '@/hooks/use-file-upload';
import { Team, TeamOnSubmit } from '@/lib/types';

const apiUrl = 'http://localhost:8080';
const thisYear = new Date().getFullYear();
const yearsOptions = Array.from({ length: thisYear - 2000 + 1 }, (_, i) => String(thisYear - i));
const countries = [
  { label: 'Czechia', value: 'CZ' },
  { label: 'Slovakia', value: 'SK' },
  { label: 'United Kingdom', value: 'UK' },
];

const emptyTeam: TeamOnSubmit = {
  name: '', tag: '', country: '', icon: undefined, discordInvite: '',
  website: '', active: true, established: '',
};

type TeamFormProps = {
  initialValues: TeamOnSubmit;
  description: string;
  defaultAvatar?: string;
  isPending: boolean;
  submitLabel: string;
  onSubmit: (team: TeamOnSubmit) => void;
};

function teamToFormValues(team: Team): TeamOnSubmit {
  return {
    name: team.name,
    tag: team.tag,
    country: team.country ?? '',
    icon: undefined,
    discordInvite: team.discordInvite ?? '',
    website: team.website ?? '',
    active: team.active,
    established: team.established?.toString() ?? '',
  };
}

function toFormData(team: TeamOnSubmit) {
  const formData = new FormData();
  if (team.name) formData.append('name', team.name.trim());
  if (team.tag) formData.append('tag', team.tag.trim());
  if (team.active) formData.append('active', String(team.active));
  if (team.country) formData.append('country', team.country);
  if (team.website.trim()) formData.append('website', team.website.trim());
  if (team.discordInvite.trim()) formData.append('discordInvite', team.discordInvite.trim());
  if (team.established) formData.append('established', team.established);
  if (team.icon instanceof File) formData.append('icon', team.icon);
  return formData;
}

async function createTeam(payload: TeamOnSubmit) {
  const response = await fetch(`${apiUrl}/teams`, { method: "POST", body: toFormData(payload) });
  if (!response.ok) {
    throw new Error((await response.text()) || `Request failed with status ${response.status}`);
  }
  return response;
}

async function editTeam(tag: string, payload: TeamOnSubmit) {
  const response = await fetch(`${apiUrl}/teams/${tag}`, { method: "PUT", body: toFormData(payload) });
  if (!response.ok) {
    throw new Error((await response.text()) || `Request failed with status ${response.status}`);
  }
  return response;
}

async function getTeam(tag: string): Promise<Team> {
  const response = await fetch(`${apiUrl}/teams/${encodeURIComponent(tag)}`);
  if (!response.ok) {
    throw new Error((await response.text()) || `Request failed with status ${response.status}`);
  }
  return response.json() as Promise<Team>;
}

function TeamForm({ initialValues, description, defaultAvatar, isPending, submitLabel, onSubmit }: TeamFormProps) {
  const [values, setValues] = useState(initialValues);
  const teamIconRef = useRef<File | FileMetadata>(initialValues.icon);
  const setValue = <Key extends keyof TeamOnSubmit>(key: Key, value: TeamOnSubmit[Key]) => {
    setValues((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.name.trim() || !values.tag.trim()) {
      toast.error('Name and tag are required');
      return;
    }
    onSubmit({ ...values, icon: teamIconRef.current });
  };

  return (
    <div className="flex w-full justify-center">
      <form className="w-full max-w-md" onSubmit={handleSubmit}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Team</FieldLegend>
            <FieldDescription>{description}</FieldDescription>
            <FieldGroup>
              <AvatarUpload defaultAvatar={defaultAvatar} onFileChange={(data) => { teamIconRef.current = data?.file; }} />
              <Field>
                <FieldLabel htmlFor="team-name">Name <span className="text-destructive">*</span></FieldLabel>
                <Input id="team-name" name="name" value={values.name} onChange={(event) => setValue('name', event.target.value)} placeholder="Warriors From Hell" required />
              </Field>
              <Field>
                <FieldLabel htmlFor="team-tag">Tag <span className="text-destructive">*</span></FieldLabel>
                <Input id="team-tag" name="tag" value={values.tag} onChange={(event) => setValue('tag', event.target.value)} placeholder="WFH" required />
                <FieldDescription>Short team name</FieldDescription>
              </Field>
              <Field className="w-full max-w-xs">
                <FieldLabel htmlFor="team-country">Country</FieldLabel>
                <Select value={values.country} onValueChange={(value) => setValue('country', value)}>
                  <SelectTrigger id="team-country"><SelectValue placeholder="Choose country" /></SelectTrigger>
                  <SelectContent><SelectGroup>{countries.map((item) => <SelectItem key={item.value} value={item.value}>{item.label}</SelectItem>)}</SelectGroup></SelectContent>
                </Select>
              </Field>
              <div className="grid grid-cols-3 gap-4">
                <Field>
                  <FieldLabel htmlFor="team-established">Established</FieldLabel>
                  <Select value={values.established} onValueChange={(value) => setValue('established', value)}>
                    <SelectTrigger id="team-established"><SelectValue placeholder="YYYY" /></SelectTrigger>
                    <SelectContent><SelectGroup>{yearsOptions.map((year) => <SelectItem key={year} value={year}>{year}</SelectItem>)}</SelectGroup></SelectContent>
                  </Select>
                </Field>
              </div>
            </FieldGroup>
          </FieldSet>
          <FieldSeparator />
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="team-website">Website</FieldLabel>
              <Input id="team-website" name="website" value={values.website} onChange={(event) => setValue('website', event.target.value)} placeholder="https://wfh-hll.team" />
            </Field>
            <Field>
              <FieldLabel htmlFor="team-discord">Discord</FieldLabel>
              <Input id="team-discord" name="discordInvite" value={values.discordInvite} onChange={(event) => setValue('discordInvite', event.target.value)} placeholder="https://discord.gg/wfhhll" />
              <FieldDescription>Discord Invite Link</FieldDescription>
            </Field>
            <Field orientation="horizontal" className="w-fit">
              <FieldLabel htmlFor="team-active">Is active?</FieldLabel>
              <Switch id="team-active" checked={values.active} onCheckedChange={(value) => setValue('active', value)} />
            </Field>
          </FieldGroup>
          <Field orientation="horizontal">
            <Button type="submit" disabled={isPending}>{isPending ? 'Saving…' : submitLabel}</Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
}

export function CreateTeamForm() {
  const queryClient = useQueryClient();
  const createTeamQuery = useMutation({
    mutationFn: (team: TeamOnSubmit) => createTeam(team),
    onSuccess: async () => {
      toast.success('Team created');
      await queryClient.invalidateQueries({ queryKey: ['teams'] });
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  return <TeamForm initialValues={emptyTeam} description="Create a new team" isPending={createTeamQuery.isPending} submitLabel="Create team" onSubmit={(team) => createTeamQuery.mutate(team)} />;
}

export function EditTeamForm({ tag }: { tag: string }) {
  const teamQuery = useQuery({ queryKey: ['teams', tag], queryFn: () => getTeam(tag) });
  if (teamQuery.isPending) return <TeamFormSkeleton />;
  if (teamQuery.isError) {
    return <div className="text-destructive flex w-full justify-center" role="alert">Unable to load team: {teamQuery.error.message}</div>;
  }
  return <LoadedEditTeamForm key={tag} originalTag={tag} team={teamQuery.data} />;
}

function LoadedEditTeamForm({ originalTag, team }: { originalTag: string; team: Team }) {
  const queryClient = useQueryClient();
  const router = useRouter();
  const editTeamQuery = useMutation({
    mutationFn: (values: TeamOnSubmit) => editTeam(originalTag, values),
    onSuccess: async (_, values) => {
      toast.success('Team updated');
      await queryClient.invalidateQueries({ queryKey: ['teams'], refetchType: 'none' });
      if (values.tag.trim() !== originalTag) {
        router.replace('/admin/teams');
      }
    },
    onError: (error) => toast.error(`Error: ${error.message}`),
  });

  return <TeamForm initialValues={teamToFormValues(team)} description={`Edit ${team.name}`} defaultAvatar={team.icon ? `${apiUrl}${team.icon}` : undefined} isPending={editTeamQuery.isPending} submitLabel="Save changes" onSubmit={(values) => editTeamQuery.mutate(values)} />;
}

function TeamFormSkeleton() {
  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-4" aria-label="Loading team">
      <Skeleton className="mx-auto size-24 rounded-full" />
      {Array.from({ length: 6 }).map((_, index) => <Skeleton key={index} className="h-10 w-full" />)}
    </div>
  );
}
