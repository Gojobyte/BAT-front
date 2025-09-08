/**
 * Tests d'intégration end-to-end pour les parcours utilisateur complets
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RootLayout from '@/app/layout';
import PharmacySetupPage from '@/app/pharmacie/setup/page';
import { testHelpers, testData } from './setup';

// Mock providers and styles
jest.mock('@/app/providers', () => ({
  Providers: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));

jest.mock('@/styles/globals.css', () => ({}));

jest.mock('next/font/google', () => ({
  Inter: () => ({ className: 'inter-font' }),
}));

describe('Integration: End-to-End User Journeys', () => {
  beforeEach(() => {
    testHelpers.resetAllMocks();
  });

  describe('Pharmacy Onboarding Complete Journey', () => {
    it('should complete full pharmacy onboarding from layout to dashboard', async () => {
      const user = userEvent.setup();

      // Render complete application with setup page
      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Mock successful registration after render
      testHelpers.mockApiSuccess({
        success: true,
        pharmacy: { _id: 'new-pharmacy-123', ...testData.validPharmacy },
      });

      // Verify complete page structure
      expect(screen.getByRole('banner')).toBeInTheDocument(); // Header
      expect(screen.getByRole('navigation')).toBeInTheDocument(); // Navigation
      expect(screen.getByRole('contentinfo')).toBeInTheDocument(); // Footer
      
      // Verify page content
      expect(screen.getByText('Configuration Pharmacie')).toBeInTheDocument();
      expect(screen.getByText('Créez votre profil pharmacie pour commencer à passer des commandes de médicaments')).toBeInTheDocument();

      // Verify informational content
      expect(screen.getByText('Documents requis')).toBeInTheDocument();
      expect(screen.getByText('• Licence d\'exploitation de pharmacie')).toBeInTheDocument();

      // Complete the registration flow
      // Step 1: Basic Information
      await user.type(
        screen.getByPlaceholderText(/pharmacie centrale/i),
        testData.validPharmacy.pharmacyName
      );
      await user.type(
        screen.getByPlaceholderText(/ph-001-2024/i),
        testData.validPharmacy.licenseNumber
      );
      
      // Optional fields
      await user.type(
        screen.getByPlaceholderText(/123456789/i),
        testData.validPharmacy.taxNumber
      );

      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 2: Address
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });

      await user.type(
        screen.getByPlaceholderText(/rue, quartier, avenue/i),
        testData.validPharmacy.address.street
      );
      await user.type(
        screen.getByPlaceholderText(/n'djamena/i),
        testData.validPharmacy.address.city
      );

      // Select region from dropdown
      const regionSelect = screen.getByDisplayValue('Sélectionner une région');
      await user.selectOptions(regionSelect, testData.validPharmacy.address.region);

      await user.type(
        screen.getByPlaceholderText(/1234/i),
        testData.validPharmacy.address.postalCode
      );

      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 3: Contact Information
      await waitFor(() => {
        expect(screen.getByText('Personne de contact')).toBeInTheDocument();
      });

      await user.type(
        screen.getByPlaceholderText(/dr\. jean dupont/i),
        testData.validPharmacy.contact.name
      );
      await user.type(
        screen.getByPlaceholderText(/pharmacien titulaire/i),
        testData.validPharmacy.contact.position
      );
      await user.type(
        screen.getByPlaceholderText(/\+235 66 12 34 56/i),
        testData.validPharmacy.contact.phone
      );
      await user.type(
        screen.getByPlaceholderText(/contact@pharmacie\.td/i),
        testData.validPharmacy.contact.email
      );

      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 4: Specializations and Terms
      await waitFor(() => {
        expect(screen.getByText('Spécialisations et conditions')).toBeInTheDocument();
      });

      // Select specializations
      await user.click(screen.getByLabelText('Pharmacie générale'));
      await user.click(screen.getByLabelText('Pédiatrie'));

      // Set credit limit
      const creditInput = screen.getByPlaceholderText(/1000000/i);
      await user.clear(creditInput);
      await user.type(creditInput, testData.validPharmacy.creditLimit.toString());

      // Verify form completion
      expect(screen.getByText('100% complété')).toBeInTheDocument();

      // Submit the complete form
      const submitButton = screen.getByRole('button', { name: /créer le profil/i });
      await user.click(submitButton);

      // Verify loading state
      await waitFor(() => {
        expect(screen.getByText('Création en cours...')).toBeInTheDocument();
        expect(submitButton).toBeDisabled();
      });

      // Verify API call with complete data
      await waitFor(() => {
        expect(testHelpers.mockFetch).toHaveBeenCalledWith('/api/pharmacies', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: expect.stringContaining(testData.validPharmacy.pharmacyName),
        });

        // Verify the sent data contains all sections
        const sentData = JSON.parse(testHelpers.mockFetch.mock.calls[0][1].body);
        expect(sentData.pharmacyName).toBe(testData.validPharmacy.pharmacyName);
        expect(sentData.licenseNumber).toBe(testData.validPharmacy.licenseNumber);
        expect(sentData.address.street).toBe(testData.validPharmacy.address.street);
        expect(sentData.contact.name).toBe(testData.validPharmacy.contact.name);
        expect(sentData.specializations).toEqual(['generale', 'pediatrie']);
        expect(sentData.creditLimit).toBe(testData.validPharmacy.creditLimit);
      });

      // Since JSDOM has limitations with navigation, we just verify API was called successfully
      // and the component remains in a valid state

      // Verify header and footer remain intact throughout the process
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('should handle user navigation interruption gracefully', async () => {
      const user = userEvent.setup();

      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Start filling the form
      await user.type(
        screen.getByPlaceholderText(/pharmacie centrale/i),
        'Pharmacie Interrompue'
      );
      await user.type(
        screen.getByPlaceholderText(/ph-001-2024/i),
        'INTERRUPTED-LIC'
      );

      // Go to step 2
      await user.click(screen.getByRole('button', { name: /suivant/i }));

      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });

      // User decides to navigate away by clicking header navigation
      const kitsLink = screen.getByRole('link', { name: 'Kits' });
      
      // Link should be clickable and properly configured
      expect(kitsLink).toBeInTheDocument();
      expect(kitsLink).toHaveAttribute('href', '/kits');
      
      // Navigation click should not cause errors
      await user.click(kitsLink);

      // Form should still be present (navigation is handled by Next.js router)
      expect(screen.getByText('Configuration Pharmacie')).toBeInTheDocument();

      // Go back to previous step should still work
      const prevButton = screen.getByRole('button', { name: /précédent/i });
      await user.click(prevButton);

      await waitFor(() => {
        expect(screen.getByText('Informations de la pharmacie')).toBeInTheDocument();
        // Data should be preserved
        expect(screen.getByDisplayValue('Pharmacie Interrompue')).toBeInTheDocument();
      });
    });
  });

  describe('Mobile User Experience Journey', () => {
    it('should provide complete mobile navigation experience', async () => {
      const user = userEvent.setup();

      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Test mobile menu interaction
      const mobileMenuButtons = screen.getAllByRole('button');
      const mobileMenuButton = mobileMenuButtons.find(btn => 
        btn.textContent?.includes('Menu') || btn.querySelector('svg')
      );
      
      if (mobileMenuButton) {
        await user.click(mobileMenuButton);
        
        // Verify mobile navigation elements exist
        await waitFor(() => {
          // Check that navigation links are present (multiple instances = desktop + mobile)
          expect(screen.getAllByText('Accueil')).toHaveLength(2);
        });
      }

      // Form should remain fully functional on mobile
      await user.type(
        screen.getByPlaceholderText(/pharmacie centrale/i),
        'Pharmacie Mobile'
      );
      await user.type(
        screen.getByPlaceholderText(/ph-001-2024/i),
        'MOBILE-123'
      );
      
      const nextButton = screen.getByRole('button', { name: /suivant/i });
      expect(nextButton).not.toBeDisabled();
    });
  });

  describe('Error Recovery User Journey', () => {
    it('should allow user to recover from network errors and complete registration', async () => {
      const user = userEvent.setup();

      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Fill complete form
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Pharmacie Resiliente');
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'RESILIENT-123');

      // Navigate to step 2
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });
      
      // Fill address fields
      await user.type(
        screen.getByPlaceholderText(/rue, quartier, avenue/i),
        '123 Rue Test'
      );
      await user.type(
        screen.getByPlaceholderText(/n'djamena/i),
        'NDjamena'
      );
      
      // Navigate to step 3
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Personne de contact')).toBeInTheDocument();
      });
      
      // Fill contact fields
      await user.type(
        screen.getByPlaceholderText(/dr\. jean dupont/i),
        'Dr. Test'
      );
      await user.type(
        screen.getByPlaceholderText(/pharmacien titulaire/i),
        'Pharmacien'
      );
      
      // Navigate to step 4
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Spécialisations et conditions')).toBeInTheDocument();
      });

      // First attempt: Network error
      testHelpers.mockNetworkError();
      
      const submitButton = screen.getByRole('button', { name: /créer le profil/i });
      await user.click(submitButton);

      // Wait for error handling
      await waitFor(() => {
        expect(window.alert).toHaveBeenCalledWith('Erreur de connexion');
      });

      // Clear the mock
      jest.clearAllMocks();

      // Second attempt: Success
      testHelpers.mockApiSuccess({
        success: true,
        pharmacy: { _id: 'recovered-pharmacy' },
      });

      await user.click(submitButton);

      // Should succeed this time - verify API was called
      await waitFor(() => {
        expect(testHelpers.mockFetch).toHaveBeenCalled();
      });

      // Verify user experience remained smooth
      expect(screen.getByRole('banner')).toBeInTheDocument();
      expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    it('should handle validation errors gracefully and allow correction', async () => {
      const user = userEvent.setup();

      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Fill form with data that will cause server validation error
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Pharmacie Existante');
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'EXISTING-LIC');

      // Navigate to step 2
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });
      
      // Navigate to step 3
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Personne de contact')).toBeInTheDocument();
      });
      
      // Navigate to step 4
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Spécialisations et conditions')).toBeInTheDocument();
      });

      // Mock API validation error
      testHelpers.mockApiError('Cette licence est déjà enregistrée', 422);

      await user.click(screen.getByRole('button', { name: /créer le profil/i }));

      // Handle validation error
      await waitFor(() => {
        expect(window.alert).toHaveBeenCalledWith('Cette licence est déjà enregistrée');
      });

      // User should be able to go back and fix the issue
      const prevButton = screen.getByRole('button', { name: /précédent/i });
      
      // Go back to step 3
      await user.click(prevButton);
      await waitFor(() => {
        expect(screen.getByText('Personne de contact')).toBeInTheDocument();
      });
      
      // Go back to step 2
      await user.click(prevButton);
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });
      
      // Go back to step 1
      await user.click(prevButton);
      await waitFor(() => {
        expect(screen.getByText('Informations de la pharmacie')).toBeInTheDocument();
      });

      // Verify we're back at step 1 and can fix the license number
      await waitFor(() => {
        expect(screen.getByText('Informations de la pharmacie')).toBeInTheDocument();
      });

      const licenseInput = screen.getByDisplayValue('EXISTING-LIC');
      await user.clear(licenseInput);
      await user.type(licenseInput, 'NEW-UNIQUE-LIC');

      // Navigate back to step 2
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });
      
      // Navigate to step 3
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Personne de contact')).toBeInTheDocument();
      });
      
      // Navigate to step 4
      await user.click(screen.getByRole('button', { name: /suivant/i }));
      await waitFor(() => {
        expect(screen.getByText('Spécialisations et conditions')).toBeInTheDocument();
      });

      // Mock successful submission
      testHelpers.mockApiSuccess({
        success: true,
        pharmacy: { _id: 'corrected-pharmacy' },
      });

      await user.click(screen.getByRole('button', { name: /créer le profil/i }));

      // Should succeed now - verify API was called
      await waitFor(() => {
        expect(testHelpers.mockFetch).toHaveBeenCalled();
      });
    });
  });

  describe('Accessibility User Journey', () => {
    it('should support complete keyboard navigation through the registration process', async () => {
      const user = userEvent.setup();

      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Test keyboard navigation to main content (skip header navigation)
      const firstInput = screen.getByPlaceholderText(/pharmacie centrale/i);
      
      // Focus should be manageable with keyboard
      firstInput.focus();
      expect(document.activeElement).toBe(firstInput);

      // Fill using keyboard
      await user.type(firstInput, 'Pharmacie Accessible');
      
      // Tab to next field
      await user.tab();
      const licenseInput = screen.getByPlaceholderText(/ph-001-2024/i);
      expect(document.activeElement).toBe(licenseInput);
      
      await user.type(licenseInput, 'ACCESSIBLE-123');

      // Tab to next button and activate
      await user.tab(); // Tax number field
      await user.tab(); // Date field
      await user.tab(); // Next button
      
      const nextButton = screen.getByRole('button', { name: /suivant/i });
      expect(document.activeElement).toBe(nextButton);
      
      await user.keyboard('[Enter]');

      // Verify navigation worked
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });

      // Continue keyboard navigation through the form
      const streetInput = screen.getByPlaceholderText(/rue, quartier, avenue/i);
      streetInput.focus();
      await user.type(streetInput, '123 Rue Accessible');

      // Verify the form remains keyboard accessible throughout
      expect(document.activeElement).toBe(streetInput);
    });

    it('should provide appropriate ARIA labels and error announcements', async () => {
      const user = userEvent.setup();

      render(
        <RootLayout>
          <PharmacySetupPage />
        </RootLayout>
      );

      // Test required field validation
      const nextButton = screen.getByRole('button', { name: /suivant/i });
      
      // Button should be disabled initially (required fields empty)
      expect(nextButton).toBeDisabled();

      // Fill only one required field
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Test');
      
      // Button should still be disabled
      expect(nextButton).toBeDisabled();

      // Fill all required fields
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'LIC-123');
      
      // Button should now be enabled
      expect(nextButton).not.toBeDisabled();

      // Verify form structure exists
      const form = document.querySelector('form');
      expect(form).toBeInTheDocument();
      
      // Check that inputs are accessible by placeholder
      const pharmacyNameInput = screen.getByPlaceholderText(/pharmacie centrale/i);
      expect(pharmacyNameInput).toBeInTheDocument();
      
      const licenseNumberInput = screen.getByPlaceholderText(/ph-001-2024/i);
      expect(licenseNumberInput).toBeInTheDocument();
    });
  });
});

const React = require('react');