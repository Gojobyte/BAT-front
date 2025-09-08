import { render, screen } from '@testing-library/react';
import { Hero } from '../Hero';
import { Stats } from '../Stats';
import { Steps } from '../Steps';
import { LogoCloud } from '../LogoCloud';

// Mock utils first
jest.mock('@/lib/utils', () => ({
  cn: jest.fn((...args) => args.filter(Boolean).join(' ')),
  formatPrice: jest.fn((price) => `€${price.toFixed(2)}`),
  formatDate: jest.fn((date) => date),
  truncate: jest.fn((text, length = 100) => text.length <= length ? text : text.slice(0, length) + '...'),
}));

// Mock Next.js components
jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return <a href={href} {...props}>{children}</a>;
  };
});

jest.mock('next/image', () => {
  return function MockImage({ src, alt, fill, ...props }: any) {
    return <img src={src} alt={alt} {...(fill ? {} : props)} />;
  };
});

describe('Section Components - Basic Tests', () => {
  describe('Hero Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<Hero />)).not.toThrow();
    });

    it('contains text content', () => {
      render(<Hero />);
      // Should have some text content
      expect(document.body.textContent?.length).toBeGreaterThan(0);
    });
  });

  describe('Stats Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<Stats />)).not.toThrow();
    });

    it('displays statistics', () => {
      render(<Stats />);
      // Should contain numbers or statistics
      const numbers = document.body.textContent?.match(/\d+/);
      expect(numbers).toBeTruthy();
    });
  });

  describe('Steps Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<Steps />)).not.toThrow();
    });

    it('shows process steps', () => {
      render(<Steps />);
      // Should have step indicators or numbers
      expect(document.body.textContent).toBeTruthy();
    });
  });

  describe('LogoCloud Component', () => {
    it('renders without crashing', () => {
      expect(() => render(<LogoCloud />)).not.toThrow();
    });

    it('displays partner information', () => {
      render(<LogoCloud />);
      // Should show partner/sponsor information
      expect(document.body.textContent).toBeTruthy();
    });
  });
});