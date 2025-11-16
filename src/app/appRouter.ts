import { createBrowserRouter } from 'react-router';

import { Layout } from '@/shared/UiKit';

import { indexPageRoute } from '@/pages/IndexPage';
import { heroPageRoute } from '@/pages/HeroPage';

export const appRoutes = [
  {
    path: '/',
    Component: Layout,
    children: [indexPageRoute, heroPageRoute],
  },
];

const appRouter = createBrowserRouter(appRoutes, {
  basename: import.meta.env.BASE_URL,
});

export default appRouter;
