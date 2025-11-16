import type { Url } from '@/shared/types/common';
import type { HeroItem } from '@/shared/types/heroes';

export type HeroListResponse = {
  count: number; // 87,
  next: Url | null; // 'https://swapi.py4e.com/api/people/?page=2',
  previous: Url | null; // null
  results: Array<HeroItem>;
};

export type HeroItemResponse = HeroItem;
