import { useQuery } from '@tanstack/react-query';

import { fetchHeroItem } from '@/shared/api';

export const useHeroItem = ({ id }: { id: number }) => {
  return useQuery({
    queryKey: ['people', id],
    queryFn: () => fetchHeroItem({ id }),
    enabled: !!id,
  });
};
