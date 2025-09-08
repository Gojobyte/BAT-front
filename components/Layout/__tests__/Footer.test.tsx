import { render, screen } from '@testing-library/react';
import { Footer } from '../Footer';

describe('Footer Component', () => {
  beforeEach(() => {
    render(<Footer />);
  });

  describe('Brand and Company Info', () => {
    it('renders the company logo and name', () => {
      expect(screen.getByText('Bienvenue à Tous')).toBeInTheDocument();
      // Vérifier la présence du conteneur de l'icône
      const iconContainer = document.querySelector('.w-8');
      expect(iconContainer).toBeInTheDocument();
    });

    it('displays company description', () => {
      const description = screen.getByText(/une pharmacie sociale qui rend accessible/i);
      expect(description).toBeInTheDocument();
    });

    it('shows contact information', () => {
      expect(screen.getByText('contact@bat.td')).toBeInTheDocument();
      expect(screen.getByText('01 23 45 67 89')).toBeInTheDocument();
      expect(screen.getByText('Paris, France')).toBeInTheDocument();
    });
  });

  describe('Navigation Links', () => {
    it('renders "Liens utiles" section', () => {
      expect(screen.getByText('Liens utiles')).toBeInTheDocument();
    });

    it('displays all useful links with correct hrefs', () => {
      const usefulLinks = [
        { text: 'Nos kits', href: '/kits' },
        { text: 'Éligibilité', href: '/eligibilite' },
        { text: 'Pharmacie sociale', href: '/pharmacie-sociale' },
        { text: 'Partenaires', href: '/partenaires' },
        { text: 'Notre impact', href: '/impact' },
      ];

      usefulLinks.forEach(({ text, href }) => {
        const link = screen.getByRole('link', { name: text });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', href);
      });
    });

    it('renders "Support" section', () => {
      expect(screen.getByText('Support')).toBeInTheDocument();
    });

    it('displays all support links with correct hrefs', () => {
      const supportLinks = [
        { text: 'FAQ', href: '/faq' },
        { text: 'Contact', href: '/contact' },
        { text: 'Actualités', href: '/actualites' },
      ];

      supportLinks.forEach(({ text, href }) => {
        const link = screen.getByRole('link', { name: text });
        expect(link).toBeInTheDocument();
        expect(link).toHaveAttribute('href', href);
      });
    });

    it('applies hover styles to navigation links', () => {
      const links = screen.getAllByRole('link');
      
      // Check that navigation links have hover classes
      const navLinks = links.filter(link => 
        link.textContent !== 'Bienvenue à Tous' // Exclude brand link
      );
      
      navLinks.forEach(link => {
        expect(link).toHaveClass('hover:text-primary-400');
      });
    });
  });

  describe('Contact Information Display', () => {
    it('displays email with mail icon', () => {
      const emailText = screen.getByText('contact@bat.td');
      const emailContainer = emailText.closest('.flex');
      expect(emailContainer).toHaveClass('items-center');
    });

    it('displays phone with phone icon', () => {
      const phoneText = screen.getByText('01 23 45 67 89');
      const phoneContainer = phoneText.closest('.flex');
      expect(phoneContainer).toHaveClass('items-center');
    });

    it('displays location with map icon', () => {
      const locationText = screen.getByText('Paris, France');
      const locationContainer = locationText.closest('.flex');
      expect(locationContainer).toHaveClass('items-center');
    });
  });

  describe('Copyright Section', () => {
    it('displays copyright notice', () => {
      expect(screen.getByText(/© 2024 Bienvenue à Tous. Tous droits réservés./)).toBeInTheDocument();
    });

    it('copyright section is properly separated', () => {
      const copyrightSection = screen.getByText(/© 2024/).closest('div');
      expect(copyrightSection).toHaveClass('border-t', 'border-white/10', 'mt-8', 'pt-8');
    });

    it('copyright text is centered', () => {
      const copyrightSection = screen.getByText(/© 2024/).closest('div');
      expect(copyrightSection).toHaveClass('text-center');
    });
  });

  describe('Layout and Styling', () => {
    it('has proper semantic structure', () => {
      const footer = screen.getByRole('contentinfo');
      expect(footer).toBeInTheDocument();
      expect(footer).toHaveClass('bg-dark-900');
    });

    it('uses responsive grid layout', () => {
      const gridContainer = document.querySelector('.grid');
      expect(gridContainer).toHaveClass('grid-cols-1', 'md:grid-cols-4');
    });

    it('applies proper spacing and styling', () => {
      const footer = screen.getByRole('contentinfo');
      expect(footer).toHaveClass('border-t', 'border-white/10');
      
      const mainContainer = footer.querySelector('.max-w-7xl');
      expect(mainContainer).toHaveClass('mx-auto', 'px-4', 'sm:px-6', 'lg:px-8', 'py-12');
    });

    it('brand section spans correct columns', () => {
      const brandSection = screen.getByText('Bienvenue à Tous').closest('.col-span-1');
      expect(brandSection).toHaveClass('md:col-span-2');
    });
  });

  describe('Accessibility', () => {
    it('has proper heading structure', () => {
      const headings = screen.getAllByRole('heading', { level: 3 });
      expect(headings).toHaveLength(2);
      expect(screen.getByRole('heading', { name: 'Liens utiles' })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Support' })).toBeInTheDocument();
    });

    it('maintains readable color contrast', () => {
      const descriptionText = screen.getByText(/une pharmacie sociale/i);
      expect(descriptionText).toHaveClass('text-gray-400');
    });

    it('all links are keyboard accessible', () => {
      const links = screen.getAllByRole('link');
      links.forEach(link => {
        expect(link).not.toHaveAttribute('tabIndex', '-1');
      });
    });
  });

  describe('Content Accuracy', () => {
    it('displays correct company mission', () => {
      const mission = screen.getByText(/rend accessible les produits de première nécessité pour tous/i);
      expect(mission).toBeInTheDocument();
    });

    it('shows all required contact methods', () => {
      // Email, phone, and location should all be present
      expect(screen.getByText('contact@bat.td')).toBeInTheDocument();
      expect(screen.getByText('01 23 45 67 89')).toBeInTheDocument();
      expect(screen.getByText('Paris, France')).toBeInTheDocument();
    });

    it('includes comprehensive navigation coverage', () => {
      // Should cover major site sections
      expect(screen.getByRole('link', { name: /nos kits/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /éligibilité/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /notre impact/i })).toBeInTheDocument();
    });
  });
});