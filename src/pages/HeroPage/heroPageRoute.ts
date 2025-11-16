import HeroPage from './HeroPage';
import { type LoaderFunctionArgs } from 'react-router';

export const heroPageRoute = {
  id: 'hero-page',
  path: '/:id',
  loader: async ({ params }: LoaderFunctionArgs) => {
    const id = params.id;
    return { id };
  },
  Component: HeroPage,
};
