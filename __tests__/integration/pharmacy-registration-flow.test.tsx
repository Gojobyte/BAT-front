/**
 * Tests d'intégration pour le flux complet d'inscription d'une pharmacie
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PharmacySetupPage from '@/app/pharmacie/setup/page';
import { testHelpers, testData } from './setup';

describe('Integration: Pharmacy Registration Flow', () => {
  beforeEach(() => {
    testHelpers.resetAllMocks();
  });

  describe('Complete Registration Journey', () => {
    it('should complete full pharmacy registration flow successfully', async () => {
      const user = userEvent.setup();

      // Mock successful API response
      testHelpers.mockApiSuccess({
        success: true,
        pharmacy: { _id: 'pharmacy-123', ...testData.validPharmacy },
      });

      // Render the setup page
      render(<PharmacySetupPage />);

      // Verify initial page load
      expect(screen.getByText('Configuration Pharmacie')).toBeInTheDocument();
      expect(screen.getByText('Créez votre profil pharmacie pour commencer à passer des commandes de médicaments')).toBeInTheDocument();

      // Step 1: Fill pharmacy basic information
      await user.type(
        screen.getByPlaceholderText(/pharmacie centrale/i),
        testData.validPharmacy.pharmacyName
      );
      await user.type(
        screen.getByPlaceholderText(/ph-001-2024/i),
        testData.validPharmacy.licenseNumber
      );
      
      // Go to next step
      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 2: Fill address information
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

      // Select region
      const regionSelect = screen.getByDisplayValue('Sélectionner une région');
      await user.selectOptions(regionSelect, testData.validPharmacy.address.region);

      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 3: Fill contact information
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

      // Step 4: Fill specializations and conditions
      await waitFor(() => {
        expect(screen.getByText('Spécialisations et conditions')).toBeInTheDocument();
      });

      // Select some specializations
      const generaleCheckbox = screen.getByLabelText('Pharmacie générale');
      const pediatrieCheckbox = screen.getByLabelText('Pédiatrie');
      await user.click(generaleCheckbox);
      await user.click(pediatrieCheckbox);

      // Fill credit limit
      const creditInput = screen.getByPlaceholderText(/1000000/i);
      await user.clear(creditInput);
      await user.type(creditInput, testData.validPharmacy.creditLimit.toString());

      // Submit the form
      const submitButton = screen.getByRole('button', { name: /créer le profil/i });
      await user.click(submitButton);

      // Verify API call is made after form submission
      await waitFor(() => {
        expect(testHelpers.mockFetch).toHaveBeenCalledWith('/api/pharmacies', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: expect.stringContaining(testData.validPharmacy.pharmacyName),
        });
      });

      // Verify the submitted data structure
      const callArgs = testHelpers.mockFetch.mock.calls[0];
      const submittedData = JSON.parse(callArgs[1].body);
      expect(submittedData.pharmacyName).toBe(testData.validPharmacy.pharmacyName);
      expect(submittedData.licenseNumber).toBe(testData.validPharmacy.licenseNumber);
      expect(submittedData.address.street).toBe(testData.validPharmacy.address.street);
      expect(submittedData.contact.name).toBe(testData.validPharmacy.contact.name);
    });

    it('should handle API validation errors gracefully', async () => {
      const user = userEvent.setup();

      // Mock API validation error
      testHelpers.mockApiError('Nom de pharmacie déjà utilisé', 422);

      render(<PharmacySetupPage />);

      // Fill minimal required information
      await user.type(
        screen.getByPlaceholderText(/pharmacie centrale/i),
        'Pharmacie Existante'
      );
      await user.type(
        screen.getByPlaceholderText(/ph-001-2024/i),
        'EXISTING-LIC'
      );

      // Navigate through all steps quickly
      for (let step = 1; step < 4; step++) {
        await user.click(screen.getByRole('button', { name: /suivant/i }));
        await waitFor(() => {
          // Wait for next step to load
          expect(document.querySelector('form')).toBeInTheDocument();
        });
      }

      // Try to submit
      const submitButton = screen.getByRole('button', { name: /créer le profil/i });
      await user.click(submitButton);

      // Verify error handling
      await waitFor(() => {
        expect(window.alert).toHaveBeenCalledWith('Nom de pharmacie déjà utilisé');
      });

      // Verify user stays on the form
      expect(screen.getByText('Spécialisations et conditions')).toBeInTheDocument();
    });

    it('should handle network errors appropriately', async () => {
      const user = userEvent.setup();

      // Mock network error
      testHelpers.mockNetworkError();

      render(<PharmacySetupPage />);

      // Fill form and submit
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Test Pharmacy');
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'TEST-123');

      // Navigate to final step
      for (let step = 1; step < 4; step++) {
        await user.click(screen.getByRole('button', { name: /suivant/i }));
        await waitFor(() => {
          expect(document.querySelector('form')).toBeInTheDocument();
        });
      }

      await user.click(screen.getByRole('button', { name: /créer le profil/i }));

      // Verify network error handling
      await waitFor(() => {
        expect(window.alert).toHaveBeenCalledWith('Erreur de connexion');
      });
    });
  });

  describe('Form Navigation', () => {
    it('should allow backward navigation through form steps', async () => {
      const user = userEvent.setup();
      render(<PharmacySetupPage />);

      // Fill first step
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Test Pharmacy');
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'TEST-123');
      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Go to step 2
      await waitFor(() => {
        expect(screen.getByText('Adresse de la pharmacie')).toBeInTheDocument();
      });

      // Go back to step 1
      const backButton = screen.getByRole('button', { name: /précédent/i });
      await user.click(backButton);

      // Verify we're back on step 1
      await waitFor(() => {
        expect(screen.getByText('Informations de la pharmacie')).toBeInTheDocument();
      });

      // Verify data is preserved
      expect(screen.getByDisplayValue('Test Pharmacy')).toBeInTheDocument();
      expect(screen.getByDisplayValue('TEST-123')).toBeInTheDocument();
    });

    it('should validate required fields before allowing progression', async () => {
      const user = userEvent.setup();
      render(<PharmacySetupPage />);

      // Try to go to next step without filling required fields
      const nextButton = screen.getByRole('button', { name: /suivant/i });
      
      // Button should be disabled when required fields are empty
      expect(nextButton).toBeDisabled();

      // Fill only pharmacy name
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Test');
      expect(nextButton).toBeDisabled(); // Still disabled

      // Fill license number as well
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'LIC-123');
      expect(nextButton).not.toBeDisabled(); // Now enabled
    });
  });

  describe('Progress Indicator', () => {
    it('should show correct progress throughout the registration flow', async () => {
      const user = userEvent.setup();
      render(<PharmacySetupPage />);

      // Step 1: 25%
      expect(screen.getByText('Étape 1 sur 4')).toBeInTheDocument();
      expect(screen.getByText('25% complété')).toBeInTheDocument();

      // Fill and go to step 2
      await user.type(screen.getByPlaceholderText(/pharmacie centrale/i), 'Test');
      await user.type(screen.getByPlaceholderText(/ph-001-2024/i), 'LIC-123');
      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 2: 50%
      await waitFor(() => {
        expect(screen.getByText('Étape 2 sur 4')).toBeInTheDocument();
        expect(screen.getByText('50% complété')).toBeInTheDocument();
      });

      // Continue to step 3
      await user.type(screen.getByPlaceholderText(/rue, quartier, avenue/i), 'Test Street');
      await user.type(screen.getByPlaceholderText(/n'djamena/i), 'Test City');
      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 3: 75%
      await waitFor(() => {
        expect(screen.getByText('Étape 3 sur 4')).toBeInTheDocument();
        expect(screen.getByText('75% complété')).toBeInTheDocument();
      });

      // Continue to step 4
      await user.type(screen.getByPlaceholderText(/dr\. jean dupont/i), 'Dr. Test');
      await user.type(screen.getByPlaceholderText(/pharmacien titulaire/i), 'Pharmacien');
      await user.type(screen.getByPlaceholderText(/\+235 66 12 34 56/i), '+235 66 12 34 56');
      await user.click(screen.getByRole('button', { name: /suivant/i }));

      // Step 4: 100%
      await waitFor(() => {
        expect(screen.getByText('Étape 4 sur 4')).toBeInTheDocument();
        expect(screen.getByText('100% complété')).toBeInTheDocument();
      });
    });
  });
});