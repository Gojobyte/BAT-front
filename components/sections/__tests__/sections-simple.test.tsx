import { render, screen } from '@testing-library/react';
import { Hero } from '../Hero';
import { Stats } from '../Stats';
import { Steps } from '../Steps';
import { LogoCloud } from '../LogoCloud';

// Mock Next.js components
jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return <a href={href} {...props}>{children}</a>;
  };
});

jest.mock('next/image', () => {
  return function MockImage({ src, alt, ...props }: any) {
    return <img src={src} alt={alt} {...props} />;
  };
});

describe('Section Components - Simple Coverage Tests', () => {
  describe('Hero Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<Hero />)).not.toThrow();
    });

    it('contains heading element', () => {
      render(<Hero />);
      const headings = screen.getAllByRole('heading');
      expect(headings.length).toBeGreaterThan(0);
    });

    it('contains links or buttons', () => {
      render(<Hero />);
      const interactiveElements = [
        ...screen.getAllByRole('link'),
        ...screen.getAllByRole('button')
      ];
      expect(interactiveElements.length).toBeGreaterThan(0);
    });

    it('renders text content', () => {
      render(<Hero />);
      expect(document.body.textContent).toBeTruthy();
      expect(document.body.textContent!.length).toBeGreaterThan(10);
    });
  });

  describe('Stats Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<Stats />)).not.toThrow();
    });

    it('displays statistical information', () => {
      render(<Stats />);
      const text = document.body.textContent;
      // Should contain numbers
      const hasNumbers = /\d+/.test(text || '');
      expect(hasNumbers).toBe(true);
    });

    it('has proper layout structure', () => {
      const { container } = render(<Stats />);
      const statElements = container.querySelectorAll('div');
      expect(statElements.length).toBeGreaterThan(0);
    });
  });

  describe('Steps Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<Steps />)).not.toThrow();
    });

    it('shows step information', () => {
      render(<Steps />);
      const content = document.body.textContent;
      expect(content).toBeTruthy();
      expect(content!.length).toBeGreaterThan(5);
    });

    it('contains process indicators', () => {
      const { container } = render(<Steps />);
      // Should have some structure for showing steps
      const divs = container.querySelectorAll('div');
      expect(divs.length).toBeGreaterThan(0);
    });
  });

  describe('LogoCloud Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<LogoCloud />)).not.toThrow();
    });

    it('displays partner/sponsor content', () => {
      render(<LogoCloud />);
      const content = document.body.textContent;
      expect(content).toBeTruthy();
    });

    it('has proper structure', () => {
      const { container } = render(<LogoCloud />);
      const elements = container.querySelectorAll('*');
      expect(elements.length).toBeGreaterThan(0);
    });
  });
});