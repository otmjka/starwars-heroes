import type { FC } from 'react';

import { Heroes } from '@/widgets/Heroes';

const IndexPage: FC = () => {
  return (
    <div data-testid="starwars-app">
      <Heroes />
    </div>
  );
};

export default IndexPage;
