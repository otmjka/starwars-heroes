import type { ColumnDef } from '@tanstack/react-table';

import type { HeroItem } from '@/shared/types/heroes';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { Link, matchPath } from 'react-router';

const getId = ({ url }: { url: string }) => {
  const pattern = '/api/people/:id';
  const match = matchPath(pattern, new URL(url).pathname);
  return match?.params?.id;
};

export const heroesTableColumns: ColumnDef<HeroItem>[] = [
  {
    id: 'id',
    accessorKey: 'id',
    cell: ({ row }) => {
      const url = row.original.url;

      return getId({ url });
    },
  },
  {
    id: 'avatar',
    header: () => <div className="text-right">!!!</div>,
    cell: ({ row }) => {
      const name = row.getValue('name') as unknown as string;
      const base = 'https://api.dicebear.com/7.x/avataaars/svg';

      const url = new URL(base);
      url.searchParams.set('seed', name);

      return (
        <Avatar>
          <AvatarImage src={url.toString()} alt={name} />
          <AvatarFallback>CN</AvatarFallback>
        </Avatar>
      );
    },
  },
  {
    accessorKey: 'name',
    header: () => <div className="text-right">Name</div>,
    cell: ({ row }) => {
      const name = row.getValue('name') as unknown as string;
      const url = row.original.url;
      const id = getId({ url });
      return (
        <div className="text-right font-medium">
          <Link to={`/${id}`}>{name}</Link>
        </div>
      );
    },
  },
  {
    id: 'stats',
    header: () => <div className="text-right">stats</div>,
    cell: ({ row }) => {
      const { height, mass, hair_color, skin_color, eye_color, birth_year } =
        row.original;
      return (
        <div>
          <div className="flex gap-1">
            <div className="text-12">h: {height}</div>
            <div className="text-12">m: {mass}</div>
            <div className="text-12">b: {birth_year}</div>
          </div>
          <div className="flex gap-1">
            <div className="text-12">hc: {hair_color}</div>
            <div className="text-12">sc: {skin_color}</div>
            <div className="text-12">yc: {eye_color}</div>
          </div>
        </div>
      );
    },
  },
  {
    id: 'stats',
    header: () => <div className="text-right">stats</div>,
    cell: ({ row }) => {
      return <div>{row.original.gender}</div>;
    },
  },
];
