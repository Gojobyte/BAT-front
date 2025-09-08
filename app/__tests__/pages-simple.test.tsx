import { render } from '@testing-library/react';
import HomePage from '../page';
import Layout from '../layout';
import { Providers } from '../providers';

// Mock all components
jest.mock('next/font/google', () => ({
  Inter: () => ({ className: 'inter-font' }),
}));

jest.mock('@/components/sections/Hero', () => ({
  Hero: function MockHero() { return <div data-testid="hero">Hero</div>; }
}));

jest.mock('@/components/sections/Stats', () => ({
  Stats: function MockStats() { return <div data-testid="stats">Stats</div>; }
}));

jest.mock('@/components/sections/Steps', () => ({
  Steps: function MockSteps() { return <div data-testid="steps">Steps</div>; }
}));

jest.mock('@/components/sections/LogoCloud', () => ({
  LogoCloud: function MockLogoCloud() { return <div data-testid="logocloud">LogoCloud</div>; }
}));

jest.mock('@/components/Layout/Header', () => ({
  Header: function MockHeader() { return <header data-testid="header">Header</header>; }
}));

jest.mock('@/components/Layout/Footer', () => ({
  Footer: function MockFooter() { return <footer data-testid="footer">Footer</footer>; }
}));

jest.mock('@tanstack/react-query', () => ({
  QueryClient: jest.fn(() => ({})),
  QueryClientProvider: ({ children }: any) => children,
}));

describe('App Pages - Simple Tests', () => {
  describe('Home Page', () => {
    it('renders without crashing', () => {
      expect(() => render(<HomePage />)).not.toThrow();
    });

    it('renders main sections', () => {
      const { getByTestId } = render(<HomePage />);
      expect(getByTestId('hero')).toBeInTheDocument();
      expect(getByTestId('stats')).toBeInTheDocument();
      expect(getByTestId('steps')).toBeInTheDocument();
      expect(getByTestId('logocloud')).toBeInTheDocument();
    });
  });

  describe('Layout', () => {
    it('renders with children', () => {
      const { getByText } = render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      );
      expect(getByText('Test Content')).toBeInTheDocument();
    });

    it('includes header and footer', () => {
      const { getByTestId } = render(
        <Layout>
          <div>Content</div>
        </Layout>
      );
      expect(getByTestId('header')).toBeInTheDocument();
      expect(getByTestId('footer')).toBeInTheDocument();
    });
  });

  describe('Providers', () => {
    it('wraps children correctly', () => {
      const { getByText } = render(
        <Providers>
          <div>Provider Test</div>
        </Providers>
      );
      expect(getByText('Provider Test')).toBeInTheDocument();
    });
  });
});