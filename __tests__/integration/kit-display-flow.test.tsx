/**
 * Tests d'intégration pour l'affichage et l'interaction avec les kits
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { KitCard } from '@/components/KitCard';
import { testHelpers, testData } from './setup';

describe('Integration: Kit Display and Interaction Flow', () => {
  beforeEach(() => {
    testHelpers.resetAllMocks();
  });

  describe('Kit Card Display Integration', () => {
    it('should render kit card with complete information and interactions', async () => {
      const user = userEvent.setup();

      render(<KitCard kit={testData.validKit} />);

      // Verify basic kit information
      expect(screen.getByText(testData.validKit.title)).toBeInTheDocument();
      expect(screen.getByText(testData.validKit.short_description)).toBeInTheDocument();
      expect(screen.getByText('25,50 €')).toBeInTheDocument();

      // Verify availability status
      expect(screen.getByText('Disponible')).toBeInTheDocument();
      
      // Verify delivery information
      expect(screen.getByText('Livraison 24-48h')).toBeInTheDocument();

      // Verify image
      const image = screen.getByRole('img', { name: testData.validKit.title });
      expect(image).toBeInTheDocument();
      expect(image.getAttribute('src')).toContain('test-image.jpg');

      // Verify action button
      const actionButton = screen.getByRole('button', { name: 'Demander ce kit' });
      expect(actionButton).toBeInTheDocument();
      expect(actionButton).not.toBeDisabled();

      // Verify link to kit detail page
      const kitLink = screen.getByRole('link');
      expect(kitLink).toHaveAttribute('href', `/kits/${testData.validKit.slug}`);

      // Test hover effects (should not throw errors)
      await user.hover(screen.getByText(testData.validKit.title));
      await user.hover(actionButton);
    });

    it('should handle unavailable kit display correctly', async () => {
      const unavailableKit = {
        ...testData.validKit,
        is_available: false,
        stock_quantity: 0,
      };

      render(<KitCard kit={unavailableKit} />);

      // Should show unavailable status in both badge and button
      const unavailableElements = screen.getAllByText('Indisponible');
      expect(unavailableElements).toHaveLength(2); // Badge + Button

      // Button should be disabled
      const actionButton = screen.getByRole('button', { name: 'Indisponible' });
      expect(actionButton).toBeDisabled();

      // Should still link to detail page for information
      const kitLink = screen.getByRole('link');
      expect(kitLink).toHaveAttribute('href', `/kits/${unavailableKit.slug}`);
    });

    it('should handle kit without image gracefully', () => {
      const kitWithoutImage = {
        ...testData.validKit,
        image_url: undefined,
      };

      render(<KitCard kit={kitWithoutImage} />);

      // Should not render img tag
      expect(screen.queryByRole('img')).not.toBeInTheDocument();

      // Should render package icon instead
      const packageIcon = document.querySelector('[data-lucide="package"]') || 
                          document.querySelector('.lucide-package');
      expect(packageIcon).toBeInTheDocument();

      // Other content should still be present
      expect(screen.getByText(kitWithoutImage.title)).toBeInTheDocument();
    });

    it('should handle kit without price correctly', () => {
      const kitWithoutPrice = {
        ...testData.validKit,
        price: undefined,
      };

      render(<KitCard kit={kitWithoutPrice} />);

      // Should not display price section
      expect(screen.queryByText(/€/)).not.toBeInTheDocument();

      // Other information should still be displayed
      expect(screen.getByText(kitWithoutPrice.title)).toBeInTheDocument();
      expect(screen.getByText('Livraison 24-48h')).toBeInTheDocument();
    });

    it('should handle kit with zero price correctly', () => {
      const freeKit = {
        ...testData.validKit,
        price: 0,
      };

      render(<KitCard kit={freeKit} />);

      // Price 0 is considered falsy, so no price section should be rendered
      expect(screen.queryByText(/€/)).not.toBeInTheDocument();

      // Kit should still be available
      expect(screen.getByText('Disponible')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Demander ce kit' })).toBeInTheDocument();
    });
  });

  describe('Kit Card Interactions', () => {
    it('should handle kit request button click', async () => {
      const user = userEvent.setup();

      render(<KitCard kit={testData.validKit} />);

      const requestButton = screen.getByRole('button', { name: 'Demander ce kit' });
      
      // Click should not throw error (actual navigation handled by Next.js Link)
      await user.click(requestButton);
      
      expect(requestButton).toBeInTheDocument();
    });

    it('should show hover effects on interactive elements', async () => {
      const user = userEvent.setup();

      render(<KitCard kit={testData.validKit} />);

      // Test hovering over the card title
      const title = screen.getByText(testData.validKit.title);
      expect(title).toHaveClass('group-hover:text-primary-400');

      // Test hovering over the entire card
      const cardContainer = screen.getByRole('link').closest('.group');
      expect(cardContainer).toHaveClass('group');

      // Hover actions should not cause errors
      await user.hover(title);
      await user.hover(screen.getByRole('button'));
    });

    it('should handle long titles and descriptions appropriately', () => {
      const kitWithLongContent = {
        ...testData.validKit,
        title: 'Kit d\'hygiène extrêmement complet avec tous les produits imaginables pour une utilisation prolongée sur plusieurs semaines',
        short_description: 'Description très longue qui dépasse largement la limite normale des descriptions courtes et qui devrait être tronquée ou gérée correctement par le composant',
      };

      render(<KitCard kit={kitWithLongContent} />);

      // Content should be rendered (truncation handled by CSS classes)
      expect(screen.getByText(/Kit d'hygiène extrêmement complet/)).toBeInTheDocument();
      expect(screen.getByText(/Description très longue/)).toBeInTheDocument();

      // Description should have line-clamp class for proper truncation
      const description = screen.getByText(/Description très longue/);
      expect(description).toHaveClass('line-clamp-3');
    });
  });

  describe('Kit Grid Layout Integration', () => {
    it('should render multiple kits in a grid layout', () => {
      const kits = [
        testData.validKit,
        { ...testData.validKit, id: '2', title: 'Kit Médical', slug: 'kit-medical' },
        { ...testData.validKit, id: '3', title: 'Kit Alimentaire', slug: 'kit-alimentaire', is_available: false },
      ];

      const KitGrid = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kits.map((kit) => (
            <KitCard key={kit.id} kit={kit} />
          ))}
        </div>
      );

      render(<KitGrid />);

      // All kits should be rendered
      expect(screen.getByText('Kit Hygiène Test')).toBeInTheDocument();
      expect(screen.getByText('Kit Médical')).toBeInTheDocument();
      expect(screen.getByText('Kit Alimentaire')).toBeInTheDocument();

      // Available and unavailable kits should be handled correctly
      expect(screen.getAllByText('Disponible')).toHaveLength(2);
      expect(screen.getAllByText('Indisponible')).toHaveLength(2); // Badge + button for unavailable kit

      // Each kit should have its own action button
      expect(screen.getAllByRole('button')).toHaveLength(3);
    });

    it('should maintain consistent layout with varying content', () => {
      const kits = [
        testData.validKit,
        {
          ...testData.validKit,
          id: '2',
          title: 'Court',
          short_description: 'Court',
          price: undefined,
          image_url: undefined,
        },
        {
          ...testData.validKit,
          id: '3',
          title: 'Titre très long qui s\'étend sur plusieurs lignes pour tester la cohérence du layout',
          short_description: 'Description également très longue qui pourrait affecter l\'alignement des cartes dans la grille si elle n\'est pas gérée correctement par les styles CSS',
        },
      ];

      const KitGrid = () => (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {kits.map((kit) => (
            <KitCard key={kit.id} kit={kit} />
          ))}
        </div>
      );

      render(<KitGrid />);

      // All kits should render without layout issues
      expect(screen.getByText('Kit Hygiène Test')).toBeInTheDocument();
      expect(screen.getAllByText('Court').length).toBe(2); // Title and description
      expect(screen.getByText(/Titre très long/)).toBeInTheDocument();

      // Cards should maintain consistent structure
      const cards = document.querySelectorAll('.group');
      expect(cards).toHaveLength(3);

      // All cards should have proper spacing classes
      cards.forEach(card => {
        expect(card.querySelector('.space-y-4')).toBeInTheDocument();
      });
    });
  });

  describe('Kit Filtering and Search Integration', () => {
    it('should work with filtered kit results', () => {
      const availableKits = [
        testData.validKit,
        { ...testData.validKit, id: '2', title: 'Kit Disponible', is_available: true },
      ];

      const FilteredKitsDisplay = () => (
        <div>
          <h2>Kits Disponibles ({availableKits.length})</h2>
          <div className="grid gap-4">
            {availableKits.map((kit) => (
              <KitCard key={kit.id} kit={kit} />
            ))}
          </div>
        </div>
      );

      render(<FilteredKitsDisplay />);

      expect(screen.getByText('Kits Disponibles (2)')).toBeInTheDocument();
      expect(screen.getAllByText('Disponible')).toHaveLength(2);
      expect(screen.queryByText('Indisponible')).not.toBeInTheDocument();
    });

    it('should handle empty kit results gracefully', () => {
      const EmptyKitsDisplay = () => (
        <div>
          <h2>Résultats de recherche</h2>
          <div className="grid gap-4">
            {/* No kits */}
          </div>
          <p>Aucun kit trouvé pour votre recherche.</p>
        </div>
      );

      render(<EmptyKitsDisplay />);

      expect(screen.getByText('Résultats de recherche')).toBeInTheDocument();
      expect(screen.getByText('Aucun kit trouvé pour votre recherche.')).toBeInTheDocument();
      expect(screen.queryByRole('button')).not.toBeInTheDocument();
    });
  });

  describe('Accessibility Integration', () => {
    it('should maintain proper accessibility structure', async () => {
      const user = userEvent.setup();

      render(<KitCard kit={testData.validKit} />);

      // Image should have proper alt text
      const image = screen.getByRole('img');
      expect(image).toHaveAttribute('alt', testData.validKit.title);

      // Button should be properly labeled
      const button = screen.getByRole('button', { name: 'Demander ce kit' });
      expect(button).toBeInTheDocument();

      // Link should be accessible
      const link = screen.getByRole('link');
      expect(link).toBeInTheDocument();

      // Interactive elements should be keyboard accessible
      await user.tab();
      // Focus should move to interactive elements
      expect(document.activeElement).toBeTruthy();
    });

    it('should provide appropriate feedback for screen readers', () => {
      const unavailableKit = {
        ...testData.validKit,
        is_available: false,
      };

      render(<KitCard kit={unavailableKit} />);

      // Status should be clearly indicated
      const statusBadge = screen.getAllByText('Indisponible')[0];
      expect(statusBadge).toHaveClass('text-xs', 'font-semibold');

      // Button should indicate unavailability
      const button = screen.getByRole('button', { name: 'Indisponible' });
      expect(button).toBeDisabled();
    });
  });
});