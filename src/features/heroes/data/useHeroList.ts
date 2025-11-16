import { useQuery } from '@tanstack/react-query';

import { fetchHeroList } from '@/shared/api';

export const useHeroList = () => {
  return useQuery({
    queryKey: ['people'],
    queryFn: fetchHeroList,
  });
};
