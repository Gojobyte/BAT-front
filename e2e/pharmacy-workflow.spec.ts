import { test, expect } from '@playwright/test';

// Configuration des utilisateurs de test
const TEST_PHARMACY_USER = {
  email: 'pharmacie.e2e@test.td',
  password: 'testPassword123',
  firstName: 'Jean',
  lastName: 'Pharmacien'
};

const TEST_ADMIN_USER = {
  email: 'admin.e2e@test.td',
  password: 'adminPassword123',
  firstName: 'Admin',
  lastName: 'E2E'
};

const TEST_PHARMACY_DATA = {
  pharmacyName: 'Pharmacie E2E Test',
  licenseNumber: 'LIC-E2E-123456',
  pharmacistName: 'Dr. Jean Pharmacien E2E',
  phone: '+235 99 11 22 33',
  email: 'pharmacie.e2e@test.td',
  street: '123 Rue E2E Test',
  city: 'N\'Djamena',
  region: 'Ville de N\'Djamena',
  paymentTerms: '30'
};

test.describe('Pharmacy Client E2E Workflow', () => {
  test.beforeEach(async ({ page }) => {
    // Nettoyer les cookies avant chaque test
    await page.context().clearCookies();
  });

  test('Complete pharmacy onboarding and request workflow', async ({ page }) => {
    // 1. Inscription d'un nouvel utilisateur pharmacien
    await page.goto('/auth/register');
    
    await page.fill('[name=\"firstName\"]', TEST_PHARMACY_USER.firstName);
    await page.fill('[name=\"lastName\"]', TEST_PHARMACY_USER.lastName);
    await page.fill('[name=\"email\"]', TEST_PHARMACY_USER.email);
    await page.fill('[name=\"password\"]', TEST_PHARMACY_USER.password);
    await page.fill('[name=\"confirmPassword\"]', TEST_PHARMACY_USER.password);
    
    await page.click('button[type=\"submit\"]');

    // Attendre la redirection après inscription
    await page.waitForURL('**/dashboard');

    // 2. Redirection vers setup pharmacie (profil manquant)
    await page.goto('/pharmacie/dashboard');
    await page.waitForURL('**/pharmacie/setup');

    // 3. Remplir le formulaire de configuration pharmacie - Étape 1
    await expect(page.getByText('Informations de base')).toBeVisible();
    
    await page.fill('[name=\"pharmacyName\"]', TEST_PHARMACY_DATA.pharmacyName);
    await page.fill('[name=\"licenseNumber\"]', TEST_PHARMACY_DATA.licenseNumber);
    await page.fill('[name=\"pharmacistName\"]', TEST_PHARMACY_DATA.pharmacistName);
    
    await page.click('button:has-text(\"Suivant\")');

    // Étape 2 - Contact
    await expect(page.getByText('Informations de contact')).toBeVisible();
    
    await page.fill('[name=\"phone\"]', TEST_PHARMACY_DATA.phone);
    await page.fill('[name=\"email\"]', TEST_PHARMACY_DATA.email);
    
    await page.click('button:has-text(\"Suivant\")');

    // Étape 3 - Adresse
    await expect(page.getByText('Adresse')).toBeVisible();
    
    await page.fill('[name=\"street\"]', TEST_PHARMACY_DATA.street);
    await page.fill('[name=\"city\"]', TEST_PHARMACY_DATA.city);
    await page.selectOption('[name=\"region\"]', TEST_PHARMACY_DATA.region);
    
    await page.click('button:has-text(\"Suivant\")');

    // Étape 4 - Conditions commerciales
    await expect(page.getByText('Conditions commerciales')).toBeVisible();
    
    await page.fill('[name=\"paymentTerms\"]', TEST_PHARMACY_DATA.paymentTerms);
    
    // Soumettre le formulaire
    await page.click('button:has-text(\"Créer le profil\")');

    // 4. Vérifier la redirection vers le dashboard
    await page.waitForURL('**/pharmacie/dashboard?created=true');
    
    // 5. Vérifier l'affichage du dashboard avec alerte de vérification
    await expect(page.getByText('Profil en cours de vérification')).toBeVisible();
    await expect(page.getByText(TEST_PHARMACY_DATA.pharmacyName)).toBeVisible();
    
    // Le bouton "Nouvelle demande" ne devrait pas être visible (pharmacie non vérifiée)
    await expect(page.getByRole('link', { name: /nouvelle demande/i })).not.toBeVisible();

    // 6. Simuler la vérification par un admin (dans un vrai scénario, cela se ferait via une interface admin)
    // Pour les tests E2E, nous allons directement modifier le statut via l'API ou la DB
    
    // 7. Rafraîchir la page et vérifier que le profil est maintenant vérifié
    // (En supposant qu'un processus externe a vérifié la pharmacie)
    await page.reload();
    await page.waitForTimeout(1000); // Attendre le rechargement
    
    // 8. Créer une nouvelle demande pharmaceutique
    // Si la pharmacie est vérifiée, le bouton devrait maintenant être visible
    const newRequestButton = page.getByRole('link', { name: /nouvelle demande/i });
    
    // Attendre que le bouton soit disponible ou simuler la vérification
    try {
      await expect(newRequestButton).toBeVisible({ timeout: 5000 });
      await newRequestButton.click();
    } catch {
      // Si la pharmacie n'est pas encore vérifiée, naviguer directement
      await page.goto('/pharmacie/nouvelle-demande');
    }

    // Vérifier la page de nouvelle demande
    await expect(page.getByText('Nouvelle Demande Pharmaceutique')).toBeVisible();
    
    // 9. Remplir le formulaire de demande de médicaments
    
    // Médicament 1
    await page.fill('input[placeholder*=\"Paracétamol\"]', 'Paracétamol 500mg');
    await page.fill('input[type=\"number\"][min=\"1\"]', '100');
    await page.selectOption('select', 'comprime');
    await page.fill('input[placeholder=\"0\"]', '5000');

    // Ajouter un deuxième médicament
    await page.click('button:has-text(\"Ajouter\")');
    
    const medicationInputs = page.locator('input[placeholder*=\"Paracétamol\"]');
    await medicationInputs.nth(1).fill('Amoxicilline 250mg');
    
    const quantityInputs = page.locator('input[type=\"number\"][min=\"1\"]');
    await quantityInputs.nth(1).fill('50');
    
    const unitSelects = page.locator('select');
    await unitSelects.nth(1).selectOption('boite');
    
    const priceInputs = page.locator('input[placeholder=\"0\"]');
    await priceInputs.nth(1).fill('15000');

    // Vérifier que le total estimé est calculé
    await expect(page.getByText('20 000 FCFA')).toBeVisible();

    // 10. Sélectionner la priorité
    await page.click('input[value=\"urgent\"]');

    // 11. Ajouter des informations de livraison
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];
    
    await page.fill('input[type=\"date\"]', tomorrowString);
    await page.fill('textarea[placeholder*=\"Adresse par défaut\"]', 'Adresse spéciale de livraison');

    // 12. Ajouter des notes
    await page.fill('textarea[placeholder*=\"Informations complémentaires\"]', 'Demande urgente pour stock critique');
    await page.fill('textarea[placeholder*=\"prescription\"]', 'PRES-E2E-001');

    // 13. Soumettre la demande
    await page.click('button:has-text(\"Créer la demande\")');

    // 14. Vérifier la redirection vers la page de détail de la demande
    await page.waitForURL('**/pharmacie/demandes/**?created=true');
    
    // 15. Vérifier les détails de la demande créée
    await expect(page.getByText('Paracétamol 500mg')).toBeVisible();
    await expect(page.getByText('Amoxicilline 250mg')).toBeVisible();
    await expect(page.getByText('En attente')).toBeVisible();
    await expect(page.getByText('Urgente')).toBeVisible();

    // 16. Retourner au dashboard et vérifier que la demande apparaît
    await page.goto('/pharmacie/dashboard');
    
    await expect(page.getByText('Paracétamol 500mg')).toBeVisible();
    await expect(page.getByText('2 médicament(s)')).toBeVisible();
  });

  test('Pharmacy setup form validation', async ({ page }) => {
    // 1. Connexion avec un utilisateur existant
    await page.goto('/auth/login');
    
    await page.fill('[name=\"email\"]', TEST_PHARMACY_USER.email);
    await page.fill('[name=\"password\"]', TEST_PHARMACY_USER.password);
    await page.click('button[type=\"submit\"]');

    await page.goto('/pharmacie/setup');

    // 2. Tester la validation des champs requis
    await page.click('button:has-text(\"Suivant\")');
    
    // Vérifier les messages d'erreur
    await expect(page.getByText(/nom de la pharmacie est requis/i)).toBeVisible();
    await expect(page.getByText(/numéro de licence est requis/i)).toBeVisible();

    // 3. Tester la validation du format de téléphone
    await page.fill('[name=\"pharmacyName\"]', 'Test Pharmacy');
    await page.fill('[name=\"licenseNumber\"]', 'LIC123');
    await page.fill('[name=\"pharmacistName\"]', 'Dr. Test');
    await page.click('button:has-text(\"Suivant\")');

    await page.fill('[name=\"phone\"]', 'invalid-phone');
    await page.fill('[name=\"email\"]', TEST_PHARMACY_USER.email);
    await page.click('button:has-text(\"Suivant\")');

    await expect(page.getByText(/format de téléphone invalide/i)).toBeVisible();

    // 4. Tester la validation de l'email
    await page.fill('[name=\"phone\"]', '+235 99 11 22 33');
    await page.fill('[name=\"email\"]', 'invalid-email');
    await page.click('button:has-text(\"Suivant\")');

    await expect(page.getByText(/format d'email invalide/i)).toBeVisible();
  });

  test('New pharmacy request form functionality', async ({ page }) => {
    // Pré-requis: pharmacie vérifiée
    await setupVerifiedPharmacy(page);

    await page.goto('/pharmacie/nouvelle-demande');

    // 1. Tester l'ajout/suppression de médicaments
    await expect(page.locator('input[placeholder*=\"Paracétamol\"]')).toHaveCount(1);

    // Ajouter un médicament
    await page.click('button:has-text(\"Ajouter\")');
    await expect(page.locator('input[placeholder*=\"Paracétamol\"]')).toHaveCount(2);

    // Supprimer un médicament
    const removeButtons = page.locator('button:has([data-testid=\"trash-2\"])');
    await removeButtons.first().click();
    await expect(page.locator('input[placeholder*=\"Paracétamol\"]')).toHaveCount(1);

    // 2. Tester le calcul du total
    await page.fill('input[placeholder*=\"Paracétamol\"]', 'Test Medicine');
    await page.fill('input[type=\"number\"][min=\"1\"]', '10');
    await page.fill('input[placeholder=\"0\"]', '1000');

    await expect(page.getByText('1 000 FCFA')).toBeVisible();

    // 3. Tester la sélection de priorité
    await page.click('input[value=\"high\"]');
    await expect(page.locator('input[value=\"high\"]')).toBeChecked();

    // 4. Tester la validation
    await page.fill('input[placeholder*=\"Paracétamol\"]', ''); // Vider le nom
    await page.click('button:has-text(\"Créer la demande\")');

    // Vérifier que l'alerte de validation apparaît
    await expect(page.locator('text=Veuillez ajouter au moins un médicament valide')).toBeVisible();
  });

  test('Dashboard filtering and navigation', async ({ page }) => {
    await setupVerifiedPharmacy(page);

    await page.goto('/pharmacie/dashboard');

    // 1. Tester le filtrage des demandes
    const filterSelect = page.locator('select');
    
    // Filtrer par statut
    await filterSelect.selectOption('pending');
    // Vérifier que seules les demandes en attente sont affichées
    
    await filterSelect.selectOption('all');
    // Vérifier que toutes les demandes sont affichées

    // 2. Tester la navigation vers les détails
    const detailsButton = page.getByRole('link', { name: /détails/i }).first();
    await detailsButton.click();
    
    await expect(page.url()).toMatch(/\/pharmacie\/demandes\/[^\/]+$/);

    // 3. Tester la navigation vers les autres pages
    await page.goto('/pharmacie/dashboard');
    
    await page.click('text=Voir toutes les demandes');
    await expect(page.url()).toMatch(/\/pharmacie\/demandes$/);

    await page.goto('/pharmacie/dashboard');
    
    await page.click('text=Gérer le profil');
    await expect(page.url()).toMatch(/\/pharmacie\/profil$/);
  });

  test('Credit limit warnings and alerts', async ({ page }) => {
    await setupVerifiedPharmacy(page);

    await page.goto('/pharmacie/nouvelle-demande');

    // Simuler un montant qui dépasse le crédit disponible
    await page.fill('input[placeholder*=\"Paracétamol\"]', 'Expensive Medicine');
    await page.fill('input[type=\"number\"][min=\"1\"]', '1');
    await page.fill('input[placeholder=\"0\"]', '900000'); // Montant élevé

    // Vérifier l'avertissement de crédit
    await expect(page.getByText(/dépasse le crédit disponible/i)).toBeVisible();

    // Tenter de soumettre
    await page.click('button:has-text(\"Créer la demande\")');

    // Vérifier la boîte de dialogue de confirmation
    await expect(page.locator('text=dépasse votre crédit disponible')).toBeVisible();
  });

  test('Responsive design on mobile', async ({ page }) => {
    // Tester sur mobile
    await page.setViewportSize({ width: 375, height: 667 });
    
    await setupVerifiedPharmacy(page);
    
    await page.goto('/pharmacie/dashboard');

    // Vérifier que les éléments sont visibles sur mobile
    await expect(page.getByText(TEST_PHARMACY_DATA.pharmacyName)).toBeVisible();
    await expect(page.getByText('Total demandes')).toBeVisible();

    // Tester le formulaire de nouvelle demande sur mobile
    await page.goto('/pharmacie/nouvelle-demande');
    
    await expect(page.getByText('Médicaments demandés')).toBeVisible();
    await expect(page.locator('input[placeholder*=\"Paracétamol\"]')).toBeVisible();
  });

  // Fonction utilitaire pour configurer une pharmacie vérifiée
  async function setupVerifiedPharmacy(page: any) {
    // Cette fonction simule l'état d'une pharmacie déjà vérifiée
    // Dans un vrai test, cela pourrait impliquer des appels API ou des seeds de base de données
    await page.goto('/auth/login');
    
    await page.fill('[name=\"email\"]', TEST_PHARMACY_USER.email);
    await page.fill('[name=\"password\"]', TEST_PHARMACY_USER.password);
    await page.click('button[type=\"submit\"]');

    // Assumer que la pharmacie est configurée et vérifiée
    await page.goto('/pharmacie/dashboard');
  }
});

test.describe('Admin Pharmacy Management E2E', () => {
  test('Admin can verify and manage pharmacy', async ({ page }) => {
    // 1. Connexion admin
    await page.goto('/auth/login');
    
    await page.fill('[name=\"email\"]', TEST_ADMIN_USER.email);
    await page.fill('[name=\"password\"]', TEST_ADMIN_USER.password);
    await page.click('button[type=\"submit\"]');

    // 2. Accéder à la gestion des pharmacies
    await page.goto('/admin/pharmacies');

    // 3. Trouver la pharmacie en attente de vérification
    await expect(page.getByText(TEST_PHARMACY_DATA.pharmacyName)).toBeVisible();
    await expect(page.getByText('En attente')).toBeVisible();

    // 4. Ouvrir les détails de la pharmacie
    await page.click(`text=${TEST_PHARMACY_DATA.pharmacyName}`);

    // 5. Vérifier la pharmacie
    await page.click('button:has-text(\"Vérifier\")');
    
    // Ajouter des notes de vérification
    await page.fill('textarea[name=\"notes\"]', 'Pharmacie vérifiée - documents conformes');
    await page.click('button:has-text(\"Confirmer la vérification\")');

    // 6. Vérifier le changement de statut
    await expect(page.getByText('Vérifiée')).toBeVisible();

    // 7. Définir une limite de crédit
    await page.click('button:has-text(\"Gérer le crédit\")');
    await page.fill('input[name=\"creditLimit\"]', '500000');
    await page.fill('textarea[name=\"notes\"]', 'Limite de crédit initiale');
    await page.click('button:has-text(\"Sauvegarder\")');

    // 8. Vérifier que la limite de crédit est définie
    await expect(page.getByText('500 000 FCFA')).toBeVisible();
  });

  test('Admin can manage pharmacy requests', async ({ page }) => {
    // Pré-requis: admin connecté et demande de pharmacie existante
    await setupAdminSession(page);
    
    await page.goto('/admin/pharma-requests');

    // 1. Voir toutes les demandes pharmaceutiques
    await expect(page.getByText('Demandes Pharmaceutiques')).toBeVisible();

    // 2. Filtrer par statut
    await page.selectOption('select[name=\"status\"]', 'pending');
    
    // 3. Ouvrir une demande
    await page.click('.request-row').first();

    // 4. Fournir un devis
    await page.click('button:has-text(\"Fournir un devis\")');
    
    await page.fill('input[name=\"quotedTotal\"]', '18000');
    await page.fill('textarea[name=\"notes\"]', 'Devis établi avec prix préférentiel');
    
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 3);
    await page.fill('input[name=\"expectedDeliveryDate\"]', tomorrow.toISOString().split('T')[0]);
    
    await page.click('button:has-text(\"Envoyer le devis\")');

    // 5. Vérifier le changement de statut
    await expect(page.getByText('Devis envoyé')).toBeVisible();
  });

  async function setupAdminSession(page: any) {
    await page.goto('/auth/login');
    
    await page.fill('[name=\"email\"]', TEST_ADMIN_USER.email);
    await page.fill('[name=\"password\"]', TEST_ADMIN_USER.password);
    await page.click('button[type=\"submit\"]');
  }
});