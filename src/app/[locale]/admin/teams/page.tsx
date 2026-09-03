'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { MoreHorizontalIcon } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from '@/i18n/navigation';
import { toast } from 'sonner';
import { Skeleton } from '@/components/ui/skeleton';
import { Team } from '@/lib/types';

export default function TeamsPage() {
  const qc = useQueryClient();
  const { data: teams, isLoading: isTeamsLoading } = useQuery<Team[]>({
    queryKey: ['teams'],
    queryFn: async () => {
      const res = await fetch('http://localhost:8080/teams');
      return await res.json();
    },
  });

  const deleteTeam = useMutation({
    mutationFn: (tag: string) =>
      fetch(`http://localhost:8080/teams/${tag}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['teams'] });
      toast('Team deleted');
    },
  });

  const handleOnDeleteClick = (tag: string) => () => {
    deleteTeam.mutate(tag);
  };

  return (
    <div className="flex flex-col align-center justify-center">
      <div className="flex flex-row justify-end">
        <Button asChild>
          <Link href="/admin/teams/create">Create</Link>
        </Button>
      </div>
      {isTeamsLoading || teams === undefined ? (
        <div className="flex w-full flex-col gap-2 mt-4">
          {Array.from({ length: 5 }).map((_, index) => (
            <div className="flex gap-4" key={index}>
              <Skeleton className="h-10 flex-1" />
              <Skeleton className="h-10 w-24" />
              <Skeleton className="h-10 w-20" />
            </div>
          ))}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-4">Icon</TableHead>
              <TableHead className="w-20">Name</TableHead>
              <TableHead className="w-8">Tag</TableHead>
              <TableHead className="w-4">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {teams.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                  No teams found.
                </TableCell>
              </TableRow>
            ) : teams.map((t) => (
              <TableRow key={t.tag}>
                <TableCell className="font-medium">
                  <img src={'http://localhost:8080' + t.icon} alt="" width={24} height={24} />
                </TableCell>
                <TableCell>{t.name}</TableCell>
                <TableCell>{t.tag}</TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="size-8">
                        <MoreHorizontalIcon />
                        <span className="sr-only">Open menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem asChild><Link href={`/admin/teams/edit/${t.tag}`}>Edit</Link></DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive" onClick={handleOnDeleteClick(t.tag)}>
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
