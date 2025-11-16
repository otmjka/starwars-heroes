import apiUrls from '../apiUrls';
import type { HeroItemResponse } from './types';

export const fetchHeroItem = async ({
  id,
}: {
  id: number;
}): Promise<HeroItemResponse> => {
  const response = await fetch(`${apiUrls.heroItem}${id}/`);
  if (!response.ok) {
    throw new Error(`${response.status}`);
  }
  return response.json();
};
