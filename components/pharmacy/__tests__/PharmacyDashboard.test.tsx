import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PharmacyDashboard from '../PharmacyDashboard';

const mockPharmacy = {
  _id: 'pharmacy-123',
  pharmacyName: 'Pharmacie Test Dashboard',
  licenseNumber: 'LIC123456',
  verificationStatus: 'verified' as const,
  status: 'active' as const,
  creditLimit: 1000000,
  currentDebt: 250000,
  paymentTerms: 30,
  address: {
    street: '123 Dashboard Street',
    city: 'N\'Djamena',
    region: 'Ville de N\'Djamena'
  }
};

const mockRequests = [
  {
    _id: 'req-1',
    items: [
      { name: 'Paracétamol', quantity: 100, unit: 'comprime', estimatedCost: 5000 }
    ],
    estimatedTotal: 5000,
    quotedTotal: 4800,
    finalTotal: 4800,
    priority: 'normal' as const,
    status: 'delivered' as const,
    trackingNumber: 'TRK001',
    paymentStatus: 'paid' as const,
    paymentDueDate: '2024-01-15',
    createdAt: '2024-01-01T00:00:00Z',
    expectedDeliveryDate: '2024-01-05'
  },
  {
    _id: 'req-2',
    items: [
      { name: 'Amoxicilline', quantity: 50, unit: 'boite', estimatedCost: 15000 }
    ],
    estimatedTotal: 15000,
    priority: 'urgent' as const,
    status: 'pending' as const,
    paymentStatus: 'pending' as const,
    createdAt: '2024-01-10T00:00:00Z'
  },
  {
    _id: 'req-3',
    items: [
      { name: 'Vitamine C', quantity: 30, unit: 'flacon', estimatedCost: 8000 }
    ],
    estimatedTotal: 8000,
    quotedTotal: 7500,
    priority: 'high' as const,
    status: 'shipped' as const,
    trackingNumber: 'TRK002',
    paymentStatus: 'pending' as const,
    createdAt: '2024-01-05T00:00:00Z',
    expectedDeliveryDate: '2024-01-12'
  }
];

describe('PharmacyDashboard', () => {
  it('renders pharmacy information correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier que le dashboard s'affiche avec les bonnes statistiques
    expect(screen.getByText('Total demandes')).toBeInTheDocument();
    expect(screen.getAllByText('En attente')).toHaveLength(3); // Stats card + filter + badge
    expect(screen.getByText('En cours')).toBeInTheDocument();
    expect(screen.getAllByText('Livrées')).toHaveLength(2); // Stats + badge
  });

  it('displays statistics correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier les statistiques
    expect(screen.getByText('3')).toBeInTheDocument(); // Total demandes
    expect(screen.getAllByText('1')).toHaveLength(3); // En attente, En cours, Livrées
  });

  it('shows credit information for pharmacy with credit limit', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier les informations de crédit
    expect(screen.getByText('1 000 000 FCFA')).toBeInTheDocument(); // Limite de crédit
    expect(screen.getByText('250 000 FCFA')).toBeInTheDocument(); // Dette actuelle
    expect(screen.getByText('750 000 FCFA')).toBeInTheDocument(); // Crédit disponible
  });

  it('does not show credit information for pharmacy without credit limit', () => {
    const pharmacyWithoutCredit = { ...mockPharmacy, creditLimit: 0 };
    
    render(
      <PharmacyDashboard 
        pharmacy={pharmacyWithoutCredit} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Ne devrait pas afficher les informations de crédit
    expect(screen.queryByText('Limite de crédit')).not.toBeInTheDocument();
  });

  it('shows verification alert for unverified pharmacy', () => {
    const unverifiedPharmacy = { ...mockPharmacy, verificationStatus: 'pending' as const };
    
    render(
      <PharmacyDashboard 
        pharmacy={unverifiedPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    expect(screen.getByText('Profil en cours de vérification')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /gérer les documents/i })).toBeInTheDocument();
  });

  it('shows rejection alert for rejected pharmacy', () => {
    const rejectedPharmacy = { ...mockPharmacy, verificationStatus: 'rejected' as const };
    
    render(
      <PharmacyDashboard 
        pharmacy={rejectedPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    expect(screen.getByText('Profil rejeté')).toBeInTheDocument();
  });

  it('shows "New Request" button only for verified pharmacy', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    expect(screen.getByRole('link', { name: /nouvelle demande/i })).toBeInTheDocument();
  });

  it('does not show "New Request" button for unverified pharmacy', () => {
    const unverifiedPharmacy = { ...mockPharmacy, verificationStatus: 'pending' as const };
    
    render(
      <PharmacyDashboard 
        pharmacy={unverifiedPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    expect(screen.queryByRole('link', { name: /nouvelle demande/i })).not.toBeInTheDocument();
  });

  it('displays recent requests with correct information', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier l'affichage des demandes (le composant affiche le nombre de médicaments, pas les noms)
    expect(screen.getAllByText(/1 médicament\(s\)/)).toHaveLength(3);

    // Vérifier les statuts
    expect(screen.getByText('Livrée')).toBeInTheDocument();
    expect(screen.getAllByText('En attente')).toHaveLength(3); // Stats + filter + badge
    expect(screen.getByText('Expédiée')).toBeInTheDocument();

    // Vérifier les priorités
    expect(screen.getByText('Normale')).toBeInTheDocument();
    expect(screen.getByText('Urgente')).toBeInTheDocument();
    expect(screen.getByText('Élevée')).toBeInTheDocument();

    // Vérifier les numéros de suivi
    expect(screen.getByText('#TRK001')).toBeInTheDocument();
    expect(screen.getByText('#TRK002')).toBeInTheDocument();
  });

  it('allows filtering requests by status', async () => {
    const user = userEvent.setup();
    
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Filtrer par "En attente"
    const filterSelect = screen.getByRole('combobox');
    await user.selectOptions(filterSelect, 'pending');

    // Vérifier que seule la demande en attente est affichée (par le statut)
    await waitFor(() => {
      expect(screen.getAllByText('En attente')).toHaveLength(3); // Stats + Filtre + Badge
      expect(screen.queryByText('Livrée')).not.toBeInTheDocument();
      expect(screen.queryByText('Expédiée')).not.toBeInTheDocument();
    });

    // Retourner à "Toutes"
    await user.selectOptions(filterSelect, 'all');

    // Vérifier que toutes les demandes sont à nouveau affichées (par les statuts)
    await waitFor(() => {
      expect(screen.getByText('Livrée')).toBeInTheDocument();
      expect(screen.getAllByText('En attente')).toHaveLength(3);
      expect(screen.getByText('Expédiée')).toBeInTheDocument();
    });
  });

  it('formats currency correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier le formatage des montants
    expect(screen.getAllByText('5 000 FCFA')).toHaveLength(1); // Estimé
    expect(screen.getAllByText('4 800 FCFA')).toHaveLength(2); // Final + Devis
  });

  it('formats dates correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier le formatage des dates (format français)
    expect(screen.getByText(/1 janv\. 2024/)).toBeInTheDocument();
    expect(screen.getByText(/10 janv\. 2024/)).toBeInTheDocument();
  });

  it('shows expected delivery dates', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier l'affichage des dates de livraison prévue
    expect(screen.getByText(/livraison prévue.*5 janv. 2024/i)).toBeInTheDocument();
    expect(screen.getByText(/livraison prévue.*12 janv. 2024/i)).toBeInTheDocument();
  });

  it('shows "Details" button for each request', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    const detailButtons = screen.getAllByRole('link', { name: /détails/i });
    expect(detailButtons).toHaveLength(3);

    // Vérifier les liens vers les détails
    expect(detailButtons[0]).toHaveAttribute('href', '/pharmacie/demandes/req-1');
    expect(detailButtons[1]).toHaveAttribute('href', '/pharmacie/demandes/req-2');
    expect(detailButtons[2]).toHaveAttribute('href', '/pharmacie/demandes/req-3');
  });

  it('shows empty state when no requests', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={[]} 
        totalRequests={0}
      />
    );

    expect(screen.getByText('Aucune demande trouvée')).toBeInTheDocument();
  });

  it('shows correct status icons', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier la présence des statuts (sans compter les éléments de filtrage)
    const badges = document.querySelectorAll('.flex.items-center.space-x-1');
    expect(badges.length).toBeGreaterThanOrEqual(3);
  });

  it('shows action buttons correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier les boutons d'action
    expect(screen.getByRole('link', { name: /nouvelle demande/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /voir toutes les demandes/i })).toHaveLength(2);
    expect(screen.getByRole('link', { name: /gérer le profil/i })).toBeInTheDocument();
  });

  it('shows "View all requests" button with correct count', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={15}
      />
    );

    const viewAllButton = screen.getByRole('link', { name: /voir toutes les demandes \(15\)/i });
    expect(viewAllButton).toBeInTheDocument();
    expect(viewAllButton).toHaveAttribute('href', '/pharmacie/demandes');
  });

  it('displays priority colors correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Les priorités devraient avoir différentes couleurs
    // Normal = blue, Urgent = red, High = orange
    const urgentText = screen.getByText('Urgente');
    const highText = screen.getByText('Élevée');
    const normalText = screen.getByText('Normale');

    expect(urgentText).toHaveClass('text-red-400');
    expect(highText).toHaveClass('text-orange-400');
    expect(normalText).toHaveClass('text-blue-400');
  });

  it('handles filter state changes correctly', async () => {
    const user = userEvent.setup();
    
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Changer le filtre plusieurs fois
    const filterSelect = screen.getByRole('combobox');
    
    await user.selectOptions(filterSelect, 'delivered');
    await waitFor(() => {
      expect(screen.getByText('Livrée')).toBeInTheDocument();
      // "En attente" reste visible dans stats et filter, mais pas dans les badges de demandes
      expect(screen.getAllByText('En attente')).toHaveLength(2); // Stats + Filter seulement
    });

    await user.selectOptions(filterSelect, 'shipped');
    await waitFor(() => {
      expect(screen.getByText('Expédiée')).toBeInTheDocument();
      expect(screen.queryByText('Livrée')).not.toBeInTheDocument();
    });
  });

  it('shows pricing information correctly', () => {
    render(
      <PharmacyDashboard 
        pharmacy={mockPharmacy} 
        initialRequests={mockRequests} 
        totalRequests={3}
      />
    );

    // Vérifier les différents types de prix
    expect(screen.getAllByText(/estimé:/i)).toHaveLength(3);
    expect(screen.getAllByText(/devis:/i)).toHaveLength(2);
    expect(screen.getAllByText(/final:/i)).toHaveLength(1);
  });
});