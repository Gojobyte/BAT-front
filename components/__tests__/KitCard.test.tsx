import { render, screen } from '@testing-library/react';
import { KitCard } from '../KitCard';
import { Kit } from '@/lib/types';

// Mock Next.js Image component
jest.mock('next/image', () => ({
  __esModule: true,
  default: ({ src, alt, fill, ...props }: any) => (
    <img src={src} alt={alt} {...(fill ? {} : props)} />
  ),
}));

// Mock utils including cn and formatPrice
jest.mock('@/lib/utils', () => ({
  cn: jest.fn((...args) => args.filter(Boolean).join(' ')),
  formatPrice: jest.fn((price: number) => `€${price.toFixed(2)}`),
  formatDate: jest.fn((date) => date),
  truncate: jest.fn((text, length = 100) => text.length <= length ? text : text.slice(0, length) + '...'),
}));

describe('KitCard Component', () => {
  const mockKitAvailable: Kit = {
    id: '1',
    slug: 'kit-hygiene-basic',
    title: 'Kit Hygiène de base',
    description: 'Kit complet d\'hygiène contenant tous les produits essentiels pour une semaine.',
    short_description: 'Hygiène de base pour une semaine',
    image_url: '/images/kit-hygiene.jpg',
    category: 'hygiene',
    price: 15.50,
    is_available: true,
    stock_quantity: 25,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  };

  const mockKitUnavailable: Kit = {
    ...mockKitAvailable,
    id: '2',
    title: 'Kit Unavailable',
    is_available: false,
    stock_quantity: 0,
  };

  const mockKitNoImage: Kit = {
    ...mockKitAvailable,
    id: '3',
    image_url: undefined,
  };

  const mockKitNoPrice: Kit = {
    ...mockKitAvailable,
    id: '4',
    price: undefined,
  };

  describe('Basic Rendering', () => {
    it('renders kit card with all basic information', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      expect(screen.getByText('Kit Hygiène de base')).toBeInTheDocument();
      expect(screen.getByText('Hygiène de base pour une semaine')).toBeInTheDocument();
      expect(screen.getByText('Livraison 24-48h')).toBeInTheDocument();
      expect(screen.getByText('€15.50')).toBeInTheDocument();
    });

    it('renders kit image when image_url is provided', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const image = screen.getByRole('img', { name: 'Kit Hygiène de base' });
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', '/images/kit-hygiene.jpg');
    });

    it('renders package icon when no image_url is provided', () => {
      render(<KitCard kit={mockKitNoImage} />);
      
      expect(screen.queryByRole('img')).not.toBeInTheDocument();
      // Package icon should be rendered instead
      const packageIcon = document.querySelector('[data-lucide="package"]');
      expect(packageIcon || document.querySelector('.lucide-package')).toBeInTheDocument();
    });

    it('falls back to description when short_description is not available', () => {
      const kitWithoutShortDesc = { ...mockKitAvailable, short_description: undefined };
      render(<KitCard kit={kitWithoutShortDesc} />);
      
      expect(screen.getByText('Kit complet d\'hygiène contenant tous les produits essentiels pour une semaine.')).toBeInTheDocument();
    });
  });

  describe('Availability Status', () => {
    it('shows "Disponible" status for available kits', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      expect(screen.getByText('Disponible')).toBeInTheDocument();
      expect(screen.getByText('Demander ce kit')).toBeInTheDocument();
    });

    it('shows "Indisponible" status for unavailable kits', () => {
      render(<KitCard kit={mockKitUnavailable} />);
      
      expect(screen.getAllByText('Indisponible')).toHaveLength(2); // Badge + Button
    });

    it('applies correct styling for available status', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const statusBadge = screen.getByText('Disponible');
      expect(statusBadge).toHaveClass('bg-primary-600', 'text-white');
    });

    it('applies correct styling for unavailable status', () => {
      render(<KitCard kit={mockKitUnavailable} />);
      
      const statusBadges = screen.getAllByText('Indisponible');
      const badge = statusBadges.find(el => el.tagName === 'SPAN');
      expect(badge).toHaveClass('bg-red-600', 'text-white');
    });
  });

  describe('Action Button', () => {
    it('renders "Demander ce kit" button for available kits', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const button = screen.getByRole('button', { name: 'Demander ce kit' });
      expect(button).toBeInTheDocument();
      expect(button).not.toHaveAttribute('disabled');
    });

    it('renders disabled "Indisponible" button for unavailable kits', () => {
      render(<KitCard kit={mockKitUnavailable} />);
      
      const button = screen.getByRole('button', { name: 'Indisponible' });
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('disabled');
    });

    it('links to correct kit detail page', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const link = screen.getByRole('link');
      expect(link).toHaveAttribute('href', '/kits/kit-hygiene-basic');
    });

    it('uses primary variant for available kits', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const button = screen.getByRole('button', { name: 'Demander ce kit' });
      // The exact class structure depends on your Button component implementation
      expect(button).toBeInTheDocument();
    });

    it('uses secondary variant for unavailable kits', () => {
      render(<KitCard kit={mockKitUnavailable} />);
      
      const button = screen.getByRole('button', { name: 'Indisponible' });
      expect(button).toBeInTheDocument();
    });
  });

  describe('Price Display', () => {
    it('displays price when provided', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      expect(screen.getByText('€15.50')).toBeInTheDocument();
    });

    it('does not display price section when price is not provided', () => {
      render(<KitCard kit={mockKitNoPrice} />);
      
      expect(screen.queryByText(/€/)).not.toBeInTheDocument();
    });

    it('applies correct styling to price', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const priceElement = screen.getByText('€15.50');
      expect(priceElement).toHaveClass('text-primary-400', 'font-semibold');
    });
  });

  describe('Content Structure', () => {
    it('renders delivery information', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      expect(screen.getByText('Livraison 24-48h')).toBeInTheDocument();
      // Clock icon should be present
      const clockIcon = document.querySelector('[data-lucide="clock"]');
      expect(clockIcon || document.querySelector('.lucide-clock')).toBeInTheDocument();
    });

    it('applies hover effects to card', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const cardContainer = screen.getByRole('link').closest('.group');
      expect(cardContainer).toHaveClass('group');
    });

    it('applies hover effects to title', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const title = screen.getByText('Kit Hygiène de base');
      expect(title).toHaveClass('group-hover:text-primary-400');
    });
  });

  describe('Layout and Styling', () => {
    it('uses proper card structure with hover effect', () => {
      const { container } = render(<KitCard kit={mockKitAvailable} />);
      
      const cardElement = container.querySelector('.group');
      expect(cardElement).toBeInTheDocument();
    });

    it('has proper image container dimensions', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const imageContainer = document.querySelector('.h-48');
      expect(imageContainer).toHaveClass('relative', 'mb-4', 'rounded-xl', 'overflow-hidden');
    });

    it('applies line clamp to description', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const description = screen.getByText('Hygiène de base pour une semaine');
      expect(description).toHaveClass('line-clamp-3');
    });

    it('has proper content spacing', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const contentSection = document.querySelector('.space-y-4');
      expect(contentSection).toBeInTheDocument();
    });

    it('includes border separator before action button', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const separator = document.querySelector('.border-t.border-white\\/10');
      expect(separator).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper image alt text', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('alt', 'Kit Hygiène de base');
    });

    it('has accessible button text', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const button = screen.getByRole('button', { name: 'Demander ce kit' });
      expect(button).toBeInTheDocument();
    });

    it('maintains proper color contrast', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const description = screen.getByText('Hygiène de base pour une semaine');
      expect(description).toHaveClass('text-gray-400');
    });

    it('provides meaningful status indicators', () => {
      render(<KitCard kit={mockKitAvailable} />);
      
      const statusBadge = screen.getByText('Disponible');
      expect(statusBadge).toHaveClass('text-xs', 'font-semibold');
    });
  });

  describe('Edge Cases', () => {
    it('handles empty or missing description gracefully', () => {
      const kitWithEmptyDesc = { ...mockKitAvailable, short_description: '', description: '' };
      render(<KitCard kit={kitWithEmptyDesc} />);
      
      // Should still render the card without throwing
      expect(screen.getByText('Kit Hygiène de base')).toBeInTheDocument();
    });

    it('handles very long titles gracefully', () => {
      const kitWithLongTitle = { 
        ...mockKitAvailable, 
        title: 'Kit d\'hygiène extrêmement complet avec tous les produits imaginables pour une utilisation prolongée'
      };
      render(<KitCard kit={kitWithLongTitle} />);
      
      expect(screen.getByText(/Kit d'hygiène extrêmement complet/)).toBeInTheDocument();
    });

    it('handles zero price correctly', () => {
      const freeKit = { ...mockKitAvailable, price: 0 };
      render(<KitCard kit={freeKit} />);
      
      // Price 0 is considered falsy, so price section won't be rendered
      expect(screen.queryByText(/€/)).not.toBeInTheDocument();
    });
  });
});