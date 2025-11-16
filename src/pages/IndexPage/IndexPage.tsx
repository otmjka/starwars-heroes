import type { FC } from 'react';
import { PeopleList } from './ui/PeopleList';

const IndexPage: FC = () => (
  <div data-testid="starwars-app" className="bg-red-500">
    <PeopleList />
  </div>
);

export default IndexPage;
