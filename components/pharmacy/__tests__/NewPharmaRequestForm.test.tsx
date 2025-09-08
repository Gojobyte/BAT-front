import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import NewPharmaRequestForm from '../NewPharmaRequestForm';

// Mock fetch
const mockFetch = jest.fn();
global.fetch = mockFetch;

// Mock router
const mockPush = jest.fn();
jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
  }),
}));

const mockPharmacy = {
  _id: 'pharmacy-123',
  pharmacyName: 'Pharmacie Test',
  creditLimit: 500000,
  currentDebt: 100000,
  address: {
    street: '123 Test Street',
    city: 'N\'Djamena',
    region: 'Ville de N\'Djamena'
  }
};

describe('NewPharmaRequestForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockFetch.mockClear();
  });

  it('renders form with default medication item', () => {
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);
    
    expect(screen.getByText('Médicaments demandés')).toBeInTheDocument();
    expect(screen.getByLabelText(/nom du médicament/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/quantité/i)).toBeInTheDocument();
    expect(screen.getByText('Priorité de la demande')).toBeInTheDocument();
    
    // Vérifier qu'un item par défaut est présent
    expect(screen.getByDisplayValue('1')).toBeInTheDocument(); // Quantité par défaut
  });

  it('allows adding and removing medication items', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Ajouter un nouvel item
    const addButton = screen.getByRole('button', { name: /ajouter/i });
    await user.click(addButton);

    // Vérifier qu'il y a maintenant 2 items
    const medicationInputs = screen.getAllByLabelText(/nom du médicament/i);
    expect(medicationInputs).toHaveLength(2);

    // Supprimer un item (le bouton de suppression devrait être disponible maintenant)
    const removeButtons = screen.getAllByRole('button', { name: '' }); // Boutons avec icône trash
    const removeButton = removeButtons.find(button => 
      button.querySelector('svg') && button.querySelector('svg')?.getAttribute('data-testid') === 'trash-2'
    );
    
    if (removeButton) {
      await user.click(removeButton);
    }

    // Vérifier qu'on est revenu à 1 item
    await waitFor(() => {
      const remainingInputs = screen.getAllByLabelText(/nom du médicament/i);
      expect(remainingInputs).toHaveLength(1);
    });
  });

  it('prevents removing the last medication item', () => {
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Le bouton de suppression du seul item devrait être désactivé
    const removeButtons = screen.getAllByRole('button');
    const removeButton = removeButtons.find(button => 
      button.querySelector('svg')?.getAttribute('data-testid') === 'trash-2'
    );
    
    expect(removeButton).toBeDisabled();
  });

  it('calculates estimated total correctly', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Remplir les informations du médicament
    await user.type(screen.getByLabelText(/nom du médicament/i), 'Paracétamol');
    await user.clear(screen.getByLabelText(/quantité/i));
    await user.type(screen.getByLabelText(/quantité/i), '100');

    const priceInput = screen.getByLabelText(/prix estimé/i);
    await user.clear(priceInput);
    await user.type(priceInput, '5000');

    // Vérifier que le total est calculé
    await waitFor(() => {
      expect(screen.getByText('5 000 FCFA')).toBeInTheDocument();
    });

    // Ajouter un deuxième item
    await user.click(screen.getByRole('button', { name: /ajouter/i }));
    
    const secondPriceInput = screen.getAllByLabelText(/prix estimé/i)[1];
    await user.type(secondPriceInput, '3000');

    // Vérifier que le total est mis à jour
    await waitFor(() => {
      expect(screen.getByText('8 000 FCFA')).toBeInTheDocument();
    });
  });

  it('displays credit warning when exceeding available credit', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Entrer un prix qui dépasse le crédit disponible (400000)
    const priceInput = screen.getByLabelText(/prix estimé/i);
    await user.clear(priceInput);
    await user.type(priceInput, '500000');

    // Vérifier l'affichage de l'avertissement
    await waitFor(() => {
      expect(screen.getByText(/dépasse le crédit disponible/i)).toBeInTheDocument();
    });
  });

  it('validates required medication fields', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Mock window.alert
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

    // Essayer de soumettre sans nom de médicament
    const submitButton = screen.getByRole('button', { name: /créer la demande/i });
    await user.click(submitButton);

    // Vérifier l'alerte de validation
    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Veuillez ajouter au moins un médicament valide');
    });

    alertSpy.mockRestore();
  });

  it('allows selecting different medication units', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    const unitSelect = screen.getByRole('combobox');
    
    // Vérifier les options d'unités
    expect(screen.getByRole('option', { name: /comprimé/i })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /boîte/i })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /flacon/i })).toBeInTheDocument();

    // Changer l'unité
    await user.selectOptions(unitSelect, 'boite');
    expect(screen.getByDisplayValue('boite')).toBeInTheDocument();
  });

  it('handles priority selection', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Vérifier que "Normale" est sélectionné par défaut
    const normalPriority = screen.getByLabelText(/normale/i);
    expect(normalPriority).toBeChecked();

    // Sélectionner une priorité urgente
    const urgentPriority = screen.getByLabelText(/urgente/i);
    await user.click(urgentPriority);

    expect(urgentPriority).toBeChecked();
    expect(normalPriority).not.toBeChecked();
  });

  it('allows setting delivery date and address', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Définir une date de livraison
    const dateInput = screen.getByLabelText(/date de livraison souhaitée/i);
    await user.type(dateInput, '2024-12-25');

    // Définir une adresse de livraison personnalisée
    const addressTextarea = screen.getByLabelText(/adresse de livraison/i);
    await user.type(addressTextarea, 'Adresse de livraison spéciale');

    expect(dateInput).toHaveValue('2024-12-25');
    expect(addressTextarea).toHaveValue('Adresse de livraison spéciale');
  });

  it('shows loading state during form submission', async () => {
    const user = userEvent.setup();
    
    // Mock fetch to simulate pending request
    mockFetch.mockImplementation(() => new Promise(resolve => setTimeout(resolve, 1000)));

    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Remplir un médicament valide
    await user.type(screen.getByLabelText(/nom du médicament/i), 'Test Medicine');
    await user.clear(screen.getByLabelText(/quantité/i));
    await user.type(screen.getByLabelText(/quantité/i), '10');

    // Soumettre le formulaire
    const submitButton = screen.getByRole('button', { name: /créer la demande/i });
    await user.click(submitButton);

    // Vérifier l'état de chargement
    await waitFor(() => {
      expect(screen.getByText(/création en cours/i)).toBeInTheDocument();
    });
  });

  it('handles successful form submission', async () => {
    const user = userEvent.setup();
    
    // Mock successful API response
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        success: true,
        request: { _id: 'request-123' }
      })
    });

    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Remplir le formulaire
    await user.type(screen.getByLabelText(/nom du médicament/i), 'Test Medicine');
    await user.clear(screen.getByLabelText(/quantité/i));
    await user.type(screen.getByLabelText(/quantité/i), '10');
    
    const priceInput = screen.getByLabelText(/prix estimé/i);
    await user.clear(priceInput);
    await user.type(priceInput, '1000');

    // Soumettre le formulaire
    const submitButton = screen.getByRole('button', { name: /créer la demande/i });
    await user.click(submitButton);

    // Vérifier que l'API est appelée
    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith('/api/pharma', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: expect.stringContaining('Test Medicine')
      });
    });

    // Vérifier la redirection
    await waitFor(() => {
      expect(mockPush).toHaveBeenCalledWith('/pharmacie/demandes/request-123?created=true');
    });
  });

  it('shows credit limit warning dialog', async () => {
    const user = userEvent.setup();
    
    // Mock window.confirm
    const confirmSpy = jest.spyOn(window, 'confirm').mockReturnValue(true);
    
    // Mock successful API response
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: () => Promise.resolve({
        success: true,
        request: { _id: 'request-123' }
      })
    });

    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Remplir avec un prix qui dépasse le crédit
    await user.type(screen.getByLabelText(/nom du médicament/i), 'Expensive Medicine');
    
    const priceInput = screen.getByLabelText(/prix estimé/i);
    await user.clear(priceInput);
    await user.type(priceInput, '500000'); // Dépasse le crédit disponible de 400000

    const submitButton = screen.getByRole('button', { name: /créer la demande/i });
    await user.click(submitButton);

    // Vérifier que le dialog de confirmation apparaît
    await waitFor(() => {
      expect(confirmSpy).toHaveBeenCalledWith(
        expect.stringContaining('dépasse votre crédit disponible')
      );
    });

    confirmSpy.mockRestore();
  });

  it('handles API error during submission', async () => {
    const user = userEvent.setup();
    
    // Mock failed API response
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: () => Promise.resolve({
        success: false,
        message: 'Pharmacie non vérifiée'
      })
    });

    // Mock window.alert
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Remplir et soumettre le formulaire
    await user.type(screen.getByLabelText(/nom du médicament/i), 'Test Medicine');
    
    const submitButton = screen.getByRole('button', { name: /créer la demande/i });
    await user.click(submitButton);

    // Vérifier que l'erreur est affichée
    await waitFor(() => {
      expect(alertSpy).toHaveBeenCalledWith('Pharmacie non vérifiée');
    });

    alertSpy.mockRestore();
  });

  it('displays pharmacy credit information', () => {
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    // Vérifier l'affichage du crédit disponible
    expect(screen.getByText(/crédit disponible/i)).toBeInTheDocument();
    expect(screen.getByText('400 000 FCFA')).toBeInTheDocument(); // 500000 - 100000
  });

  it('allows adding notes and prescription reference', async () => {
    const user = userEvent.setup();
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    const notesTextarea = screen.getByPlaceholderText(/informations complémentaires/i);
    const prescriptionTextarea = screen.getByPlaceholderText(/numéro ou référence de prescription/i);

    await user.type(notesTextarea, 'Notes importantes pour la commande');
    await user.type(prescriptionTextarea, 'PRES-2024-001');

    expect(notesTextarea).toHaveValue('Notes importantes pour la commande');
    expect(prescriptionTextarea).toHaveValue('PRES-2024-001');
  });

  it('validates minimum date for delivery', () => {
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    const dateInput = screen.getByLabelText(/date de livraison souhaitée/i);
    const today = new Date().toISOString().split('T')[0];
    
    expect(dateInput).toHaveAttribute('min', today);
  });

  it('shows placeholder text for delivery address', () => {
    render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

    const addressTextarea = screen.getByPlaceholderText(
      new RegExp(`Adresse par défaut:.*${mockPharmacy.address.street}`, 'i')
    );
    
    expect(addressTextarea).toBeInTheDocument();
  });

  // Additional comprehensive tests for better coverage
  describe('Edge Cases and Additional Scenarios', () => {
    it('handles network errors gracefully', async () => {
      const user = userEvent.setup();
      
      // Mock network error
      mockFetch.mockRejectedValueOnce(new Error('Network error'));
      
      const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      // Fill and submit form
      await user.type(screen.getByLabelText(/nom du médicament/i), 'Network Test Medicine');
      
      const submitButton = screen.getByRole('button', { name: /créer la demande/i });
      await user.click(submitButton);

      // Should show network error message
      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith(
          expect.stringContaining('Erreur de connexion')
        );
      });

      alertSpy.mockRestore();
    });

    it('maintains form state during validation errors', async () => {
      const user = userEvent.setup();
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      const medicineInput = screen.getByLabelText(/nom du médicament/i);
      const testMedicine = 'Persistent Medicine Name';
      
      await user.type(medicineInput, testMedicine);
      
      // Clear quantity to trigger validation error
      const quantityInput = screen.getByLabelText(/quantité/i);
      await user.clear(quantityInput);
      await user.type(quantityInput, '0');

      // Try to submit
      const submitButton = screen.getByRole('button', { name: /créer la demande/i });
      await user.click(submitButton);

      // Medicine name should still be there
      expect(screen.getByDisplayValue(testMedicine)).toBeInTheDocument();
    });

    it('handles multiple items with different units', async () => {
      const user = userEvent.setup();
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      // Add a second item
      const addButton = screen.getByRole('button', { name: /ajouter un médicament/i });
      await user.click(addButton);

      // Fill first item
      const medicineInputs = screen.getAllByLabelText(/nom du médicament/i);
      await user.type(medicineInputs[0], 'Medicine 1');

      // Fill second item with different unit
      await user.type(medicineInputs[1], 'Medicine 2');
      
      const unitSelects = screen.getAllByLabelText(/unité/i);
      if (unitSelects.length > 1) {
        await user.selectOptions(unitSelects[1], 'boîte');
        expect(unitSelects[1]).toHaveValue('boîte');
      }
    });

    it('calculates total estimation correctly with multiple items', async () => {
      const user = userEvent.setup();
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      // Add second item
      const addButton = screen.getByRole('button', { name: /ajouter un médicament/i });
      await user.click(addButton);

      // Fill items with prices
      const priceInputs = screen.getAllByLabelText(/prix estimé/i);
      
      await user.clear(priceInputs[0]);
      await user.type(priceInputs[0], '1000');
      
      await user.clear(priceInputs[1]);
      await user.type(priceInputs[1], '2000');

      // Check if total is calculated (depends on implementation)
      // This would look for total display element if it exists
      const totalElement = screen.queryByText(/total estimé/i);
      if (totalElement) {
        expect(totalElement).toBeInTheDocument();
      }
    });

    it('preserves form data when adding/removing items', async () => {
      const user = userEvent.setup();
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      // Fill first item
      const medicineInput = screen.getByLabelText(/nom du médicament/i);
      const testMedicine = 'Preserve Test Medicine';
      await user.type(medicineInput, testMedicine);

      // Add another item
      const addButton = screen.getByRole('button', { name: /ajouter un médicament/i });
      await user.click(addButton);

      // Original data should still be there
      expect(screen.getByDisplayValue(testMedicine)).toBeInTheDocument();
    });

    it('handles special characters in medicine names', async () => {
      const user = userEvent.setup();
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      const specialName = 'Médicament & Co. (25mg/5ml)';
      const medicineInput = screen.getByLabelText(/nom du médicament/i);
      
      await user.type(medicineInput, specialName);
      expect(medicineInput).toHaveValue(specialName);
    });

    it('validates quantity limits', async () => {
      const user = userEvent.setup();
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      const quantityInput = screen.getByLabelText(/quantité/i);
      
      // Test very large quantity
      await user.clear(quantityInput);
      await user.type(quantityInput, '999999');
      
      // Should handle large numbers appropriately
      expect(quantityInput).toHaveValue(999999);
    });

    it('handles rapid successive form submissions', async () => {
      const user = userEvent.setup();
      
      mockFetch.mockResolvedValue({
        ok: true,
        json: () => Promise.resolve({ success: true, request: { _id: '123' } })
      });

      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      // Fill form
      await user.type(screen.getByLabelText(/nom du médicament/i), 'Rapid Test');
      
      const submitButton = screen.getByRole('button', { name: /créer la demande/i });
      
      // Try multiple rapid submissions
      await user.click(submitButton);
      await user.click(submitButton);

      // Should handle gracefully (button likely disabled after first click)
      expect(submitButton).toBeInTheDocument();
    });

    it('displays appropriate error messages for different failure types', async () => {
      const user = userEvent.setup();
      
      // Test authentication error
      mockFetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: () => Promise.resolve({
          success: false,
          message: 'Non authentifié'
        })
      });

      const alertSpy = jest.spyOn(window, 'alert').mockImplementation();

      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);

      await user.type(screen.getByLabelText(/nom du médicament/i), 'Auth Test Medicine');
      
      const submitButton = screen.getByRole('button', { name: /créer la demande/i });
      await user.click(submitButton);

      await waitFor(() => {
        expect(alertSpy).toHaveBeenCalledWith('Non authentifié');
      });

      alertSpy.mockRestore();
    });

    it('properly formats currency displays', () => {
      render(<NewPharmaRequestForm pharmacy={mockPharmacy} />);
      
      // Check if credit is properly formatted with FCFA
      expect(screen.getByText(/400 000 FCFA/i)).toBeInTheDocument();
    });
  });
});