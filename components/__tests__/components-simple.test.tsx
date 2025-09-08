import { render, screen } from '@testing-library/react';
import { KitCard } from '../KitCard';

// Mock Next.js components
jest.mock('next/image', () => {
  return function MockImage({ src, alt, fill, ...props }: any) {
    return <img src={src} alt={alt} {...(fill ? {} : props)} />;
  };
});

jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return <a href={href} {...props}>{children}</a>;
  };
});

jest.mock('@/lib/utils', () => ({
  cn: jest.fn((...args) => args.filter(Boolean).join(' ')),
  formatPrice: (price: number) => `${price.toFixed(2)}€`,
  formatDate: jest.fn((date) => date),
  truncate: jest.fn((text, length = 100) => text.length <= length ? text : text.slice(0, length) + '...'),
}));

describe('Components - Simple Tests', () => {
  describe('KitCard', () => {
    const mockKit = {
      id: '1',
      slug: 'test-kit',
      title: 'Test Kit',
      short_description: 'Test description',
      description: 'Full test description',
      image_url: '/test-image.jpg',
      category: 'test',
      price: 29.99,
      is_available: true,
      stock_quantity: 10,
      created_at: '2024-01-01',
      updated_at: '2024-01-01',
    };

    it('renders without crashing', () => {
      expect(() => render(<KitCard kit={mockKit} />)).not.toThrow();
    });

    it('displays kit title', () => {
      render(<KitCard kit={mockKit} />);
      expect(screen.getByText('Test Kit')).toBeInTheDocument();
    });

    it('displays kit description', () => {
      render(<KitCard kit={mockKit} />);
      expect(screen.getByText('Test description')).toBeInTheDocument();
    });

    it('displays price when available', () => {
      render(<KitCard kit={mockKit} />);
      expect(screen.getByText('29.99€')).toBeInTheDocument();
    });

    it('shows availability status', () => {
      render(<KitCard kit={mockKit} />);
      expect(screen.getByText('Disponible')).toBeInTheDocument();
    });

    it('shows unavailable status for out of stock items', () => {
      const unavailableKit = { ...mockKit, is_available: false };
      render(<KitCard kit={unavailableKit} />);
      expect(screen.getAllByText('Indisponible')).toHaveLength(2); // Badge + Button
    });

    it('renders image when provided', () => {
      render(<KitCard kit={mockKit} />);
      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('src', '/test-image.jpg');
      expect(image).toHaveAttribute('alt', 'Test Kit');
    });

    it('handles missing image', () => {
      const kitWithoutImage = { ...mockKit, image_url: undefined };
      render(<KitCard kit={kitWithoutImage} />);
      // Should still render without crashing
      expect(screen.getByText('Test Kit')).toBeInTheDocument();
    });

    it('links to kit detail page', () => {
      render(<KitCard kit={mockKit} />);
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', '/kits/test-kit');
    });

    it('shows request button for available kits', () => {
      render(<KitCard kit={mockKit} />);
      expect(screen.getByRole('button', { name: /demander ce kit/i })).toBeInTheDocument();
    });

    it('shows disabled button for unavailable kits', () => {
      const unavailableKit = { ...mockKit, is_available: false };
      render(<KitCard kit={unavailableKit} />);
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
    });
  });
});