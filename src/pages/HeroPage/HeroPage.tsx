import type { FC } from 'react';
import { useRouteLoaderData } from 'react-router';
import HeroCard from './HeroCard';

const HeroPage: FC = () => {
  const { id } = useRouteLoaderData('hero-page');
  return (
    <div data-testid="starwars-app">
      <HeroCard id={id} />
    </div>
  );
};

export default HeroPage;
