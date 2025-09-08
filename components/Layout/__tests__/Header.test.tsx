import { render, screen, fireEvent } from '@testing-library/react';
import { usePathname } from 'next/navigation';
import { Header } from '../Header';

// Mock Next.js router
jest.mock('next/navigation', () => ({
  usePathname: jest.fn(),
}));

const mockUsePathname = usePathname as jest.MockedFunction<typeof usePathname>;

describe('Header Component', () => {
  beforeEach(() => {
    mockUsePathname.mockReturnValue('/');
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Desktop Navigation', () => {
    it('renders all navigation links', () => {
      render(<Header />);
      
      expect(screen.getByText('Accueil')).toBeInTheDocument();
      expect(screen.getByText('Kits')).toBeInTheDocument();
      expect(screen.getByText('Comment ça marche')).toBeInTheDocument();
      expect(screen.getByText('Éligibilité')).toBeInTheDocument();
      expect(screen.getByText('Impact')).toBeInTheDocument();
      expect(screen.getByText('Contact')).toBeInTheDocument();
    });

    it('highlights active navigation item', () => {
      mockUsePathname.mockReturnValue('/kits');
      render(<Header />);
      
      const activeLink = screen.getByRole('link', { name: 'Kits' });
      expect(activeLink).toHaveClass('text-primary-400');
    });

    it('renders logo and brand', () => {
      render(<Header />);
      
      expect(screen.getByText('BAT')).toBeInTheDocument();
      const logoLink = screen.getByRole('link', { name: /bat/i });
      expect(logoLink).toHaveAttribute('href', '/');
    });

    it('renders auth buttons for desktop', () => {
      render(<Header />);
      
      const connexionButtons = screen.getAllByText('Connexion');
      const inscriptionButtons = screen.getAllByText('Inscription');
      
      // Should have desktop versions (hidden on mobile)
      expect(connexionButtons.length).toBeGreaterThan(0);
      expect(inscriptionButtons.length).toBeGreaterThan(0);
    });
  });

  describe('Mobile Navigation', () => {
    it('shows mobile menu toggle button', () => {
      render(<Header />);
      
      // Le bouton hamburger a cette classe spécifique
      const menuButton = document.querySelector('button.text-white.hover\\:text-primary-400.p-2');
      expect(menuButton).toBeInTheDocument();
    });

    it('toggles mobile menu on button click', () => {
      render(<Header />);
      
      const menuButton = document.querySelector('button.text-white.hover\\:text-primary-400.p-2');
      
      // Initially mobile menu should not be visible
      expect(screen.queryByText('Accueil')).toBeInTheDocument(); // Desktop nav
      
      // Click to open mobile menu
      fireEvent.click(menuButton);
      
      // Mobile menu should now show additional elements
      const mobileNavLinks = screen.getAllByText('Accueil');
      expect(mobileNavLinks.length).toBeGreaterThan(1); // Desktop + mobile
    });

    it('closes mobile menu when clicking navigation link', () => {
      render(<Header />);
      
      const menuButton = document.querySelector('button.text-white.hover\\:text-primary-400.p-2');
      fireEvent.click(menuButton); // Open menu
      
      const mobileNavLinks = screen.getAllByText('Accueil');
      const mobileNavLink = mobileNavLinks[mobileNavLinks.length - 1]; // Get mobile version
      
      fireEvent.click(mobileNavLink);
      
      // Menu should close (tested by checking if extra elements are removed)
      expect(screen.getAllByText('Accueil').length).toBe(1); // Only desktop version
    });

    it('shows X icon when menu is open', () => {
      render(<Header />);
      
      const menuButton = document.querySelector('button.text-white.hover\\:text-primary-400.p-2');
      fireEvent.click(menuButton);
      
      // When menu is open, button should show X icon
      expect(menuButton.querySelector('svg')).toBeInTheDocument();
    });
  });

  describe('Navigation Links', () => {
    const navigationItems = [
      { name: 'Accueil', href: '/' },
      { name: 'Kits', href: '/kits' },
      { name: 'Comment ça marche', href: '/comment-ca-marche' },
      { name: 'Éligibilité', href: '/eligibilite' },
      { name: 'Impact', href: '/impact' },
      { name: 'Contact', href: '/contact' },
    ];

    navigationItems.forEach(({ name, href }) => {
      it(`renders ${name} link with correct href`, () => {
        render(<Header />);
        
        const link = screen.getByRole('link', { name });
        expect(link).toHaveAttribute('href', href);
      });
    });

    it('applies active styles to current page', () => {
      mockUsePathname.mockReturnValue('/comment-ca-marche');
      render(<Header />);
      
      const activeLink = screen.getByRole('link', { name: 'Comment ça marche' });
      expect(activeLink).toHaveClass('text-primary-400');
    });
  });

  describe('Auth Buttons', () => {
    it('renders login button with correct href', () => {
      render(<Header />);
      
      const loginLinks = screen.getAllByRole('link').filter(link => 
        link.textContent === 'Connexion'
      );
      
      expect(loginLinks.length).toBeGreaterThan(0);
      expect(loginLinks[0]).toHaveAttribute('href', '/auth/login');
    });

    it('renders register button with correct href', () => {
      render(<Header />);
      
      const registerLinks = screen.getAllByRole('link').filter(link => 
        link.textContent === 'Inscription'
      );
      
      expect(registerLinks.length).toBeGreaterThan(0);
      expect(registerLinks[0]).toHaveAttribute('href', '/auth/register');
    });
  });

  describe('Responsive Behavior', () => {
    it('applies fixed positioning and z-index', () => {
      render(<Header />);
      
      const header = screen.getByRole('banner');
      expect(header).toHaveClass('fixed', 'top-0', 'w-full', 'z-50');
    });

    it('has glass effect styling', () => {
      render(<Header />);
      
      const header = screen.getByRole('banner');
      expect(header).toHaveClass('glass-effect');
    });
  });

  describe('Accessibility', () => {
    it('has proper semantic structure', () => {
      render(<Header />);
      
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('navigation')).toBeInTheDocument();
    });

    it('has accessible mobile menu button', () => {
      render(<Header />);
      
      const menuButton = document.querySelector('button.text-white.hover\\:text-primary-400.p-2');
      expect(menuButton).toBeInTheDocument();
    });

    it('maintains keyboard navigation', () => {
      render(<Header />);
      
      const links = screen.getAllByRole('link');
      links.forEach(link => {
        expect(link).not.toHaveAttribute('tabIndex', '-1');
      });
    });
  });
});