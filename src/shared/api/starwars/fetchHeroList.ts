import apiUrls from '../apiUrls';
import type { HeroListResponse } from './types';

export const fetchHeroList = async (): Promise<HeroListResponse> => {
  const response = await fetch(apiUrls.heroList);
  if (!response.ok) {
    throw new Error(`${response.status}`);
  }
  return response.json();
};
