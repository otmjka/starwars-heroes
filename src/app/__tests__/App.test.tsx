import { act } from 'react';
import { createMemoryRouter } from 'react-router';
import { render, screen } from '@testing-library/react';
import { App } from '@/app';
import { appRoutes } from '../appRouter';

describe('App tests', () => {
  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
  });

  it('render app', async () => {
    expect(localStorage.getItem('REACT_QUERY_CACHE')).toBeNull();

    const router = createMemoryRouter(appRoutes, {
      initialEntries: ['/starwars-heroes/'],
      initialIndex: 0,
      basename: '/starwars-heroes/',
    });
    let debug: () => void = () => {};
    await act(async () => {
      const reuslt = render(<App appRouter={router} />);
      debug = reuslt.debug;
    });
    debug();

    expect(screen.getByTestId(`starwars-app`)).toBeInTheDocument();
  });
});
