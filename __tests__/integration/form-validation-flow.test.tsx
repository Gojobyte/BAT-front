/**
 * Tests d'intégration pour la validation et soumission complète des formulaires
 */
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { testHelpers } from './setup';

describe('Integration: Form Validation and Submission Flow', () => {
  beforeEach(() => {
    testHelpers.resetAllMocks();
  });

  describe('Input Component Integration', () => {
    it('should handle complete input lifecycle with validation', async () => {
      const user = userEvent.setup();
      const mockOnChange = jest.fn();

      const TestForm = () => {
        const [value, setValue] = React.useState('');
        const [error, setError] = React.useState('');

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const newValue = e.target.value;
          setValue(newValue);
          mockOnChange(newValue);
          
          // Simple validation
          if (newValue.length < 3) {
            setError('Minimum 3 caractères requis');
          } else {
            setError('');
          }
        };

        return (
          <form>
            <Input
              label="Nom de test"
              value={value}
              onChange={handleChange}
              error={error}
              placeholder="Entrez votre nom"
              required
            />
            <Button type="submit" disabled={!!error || !value}>
              Valider
            </Button>
          </form>
        );
      };

      render(<TestForm />);

      // Verify initial state
      const input = screen.getByPlaceholderText('Entrez votre nom');
      const submitButton = screen.getByRole('button', { name: 'Valider' });
      
      expect(input).toBeInTheDocument();
      expect(submitButton).toBeDisabled();
      expect(screen.queryByText('Minimum 3 caractères requis')).not.toBeInTheDocument();

      // Test invalid input
      await user.type(input, 'ab');
      expect(mockOnChange).toHaveBeenCalledWith('ab');
      
      await waitFor(() => {
        expect(screen.getByText('Minimum 3 caractères requis')).toBeInTheDocument();
        expect(submitButton).toBeDisabled();
      });

      // Test valid input
      await user.clear(input);
      await user.type(input, 'abc');
      
      await waitFor(() => {
        expect(screen.queryByText('Minimum 3 caractères requis')).not.toBeInTheDocument();
        expect(submitButton).not.toBeDisabled();
      });
    });

    it('should handle different input types correctly', async () => {
      const user = userEvent.setup();

      const MultiInputForm = () => (
        <form>
          <Input
            label="Email"
            type="email"
            placeholder="email@example.com"
            data-testid="email-input"
          />
          <Input
            label="Mot de passe"
            type="password"
            placeholder="••••••••"
            data-testid="password-input"
          />
          <Input
            label="Téléphone"
            type="tel"
            placeholder="+235 66 12 34 56"
            data-testid="phone-input"
          />
          <Input
            label="Date de naissance"
            type="date"
            data-testid="date-input"
          />
        </form>
      );

      render(<MultiInputForm />);

      // Test email input
      const emailInput = screen.getByTestId('email-input');
      expect(emailInput).toHaveAttribute('type', 'email');
      await user.type(emailInput, 'test@example.com');
      expect(emailInput).toHaveValue('test@example.com');

      // Test password input
      const passwordInput = screen.getByTestId('password-input');
      expect(passwordInput).toHaveAttribute('type', 'password');
      await user.type(passwordInput, 'secret123');
      expect(passwordInput).toHaveValue('secret123');

      // Test phone input
      const phoneInput = screen.getByTestId('phone-input');
      expect(phoneInput).toHaveAttribute('type', 'tel');
      await user.type(phoneInput, '+235661234567');
      expect(phoneInput).toHaveValue('+235661234567');

      // Test date input
      const dateInput = screen.getByTestId('date-input');
      expect(dateInput).toHaveAttribute('type', 'date');
      await user.type(dateInput, '1990-01-01');
      expect(dateInput).toHaveValue('1990-01-01');
    });
  });

  describe('Complex Form Integration', () => {
    it('should handle multi-step form validation correctly', async () => {
      const user = userEvent.setup();
      const mockSubmit = jest.fn();

      const MultiStepForm = () => {
        const [step, setStep] = React.useState(1);
        const [formData, setFormData] = React.useState({
          name: '',
          email: '',
          phone: '',
          address: '',
        });
        const [errors, setErrors] = React.useState<Record<string, string>>({});

        const validateStep = (currentStep: number) => {
          const newErrors: Record<string, string> = {};

          if (currentStep === 1) {
            if (!formData.name) newErrors.name = 'Nom requis';
            if (!formData.email) newErrors.email = 'Email requis';
          } else if (currentStep === 2) {
            if (!formData.phone) newErrors.phone = 'Téléphone requis';
            if (!formData.address) newErrors.address = 'Adresse requise';
          }

          setErrors(newErrors);
          return Object.keys(newErrors).length === 0;
        };

        const handleNext = () => {
          if (validateStep(step)) {
            setStep(step + 1);
          }
        };

        const handlePrevious = () => {
          setStep(step - 1);
          setErrors({});
        };

        const handleSubmit = (e: React.FormEvent) => {
          e.preventDefault();
          if (validateStep(step)) {
            mockSubmit(formData);
          }
        };

        const updateField = (field: string, value: string) => {
          setFormData(prev => ({ ...prev, [field]: value }));
          // Clear error when user starts typing
          if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
          }
        };

        return (
          <form onSubmit={handleSubmit}>
            <div>Étape {step} sur 2</div>
            
            {step === 1 && (
              <>
                <Input
                  label="Nom *"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  error={errors.name}
                  data-testid="name-input"
                />
                <Input
                  label="Email *"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  error={errors.email}
                  data-testid="email-input"
                />
                <Button type="button" onClick={handleNext} data-testid="next-button">
                  Suivant
                </Button>
              </>
            )}

            {step === 2 && (
              <>
                <Input
                  label="Téléphone *"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  error={errors.phone}
                  data-testid="phone-input"
                />
                <Input
                  label="Adresse *"
                  value={formData.address}
                  onChange={(e) => updateField('address', e.target.value)}
                  error={errors.address}
                  data-testid="address-input"
                />
                <Button type="button" onClick={handlePrevious} data-testid="prev-button">
                  Précédent
                </Button>
                <Button type="submit" data-testid="submit-button">
                  Valider
                </Button>
              </>
            )}
          </form>
        );
      };

      render(<MultiStepForm />);

      // Step 1: Test validation
      expect(screen.getByText('Étape 1 sur 2')).toBeInTheDocument();
      
      // Try to proceed without filling required fields
      await user.click(screen.getByTestId('next-button'));
      
      await waitFor(() => {
        expect(screen.getByText('Nom requis')).toBeInTheDocument();
        expect(screen.getByText('Email requis')).toBeInTheDocument();
      });

      // Fill required fields
      await user.type(screen.getByTestId('name-input'), 'Jean Dupont');
      await user.type(screen.getByTestId('email-input'), 'jean@example.com');

      // Errors should clear when typing
      await waitFor(() => {
        expect(screen.queryByText('Nom requis')).not.toBeInTheDocument();
        expect(screen.queryByText('Email requis')).not.toBeInTheDocument();
      });

      // Proceed to step 2
      await user.click(screen.getByTestId('next-button'));

      await waitFor(() => {
        expect(screen.getByText('Étape 2 sur 2')).toBeInTheDocument();
      });

      // Step 2: Test validation
      await user.click(screen.getByTestId('submit-button'));
      
      await waitFor(() => {
        expect(screen.getByText('Téléphone requis')).toBeInTheDocument();
        expect(screen.getByText('Adresse requise')).toBeInTheDocument();
      });

      // Fill step 2 fields
      await user.type(screen.getByTestId('phone-input'), '+235 66 12 34 56');
      await user.type(screen.getByTestId('address-input'), '123 Rue Test');

      // Submit form
      await user.click(screen.getByTestId('submit-button'));

      await waitFor(() => {
        expect(mockSubmit).toHaveBeenCalledWith({
          name: 'Jean Dupont',
          email: 'jean@example.com',
          phone: '+235 66 12 34 56',
          address: '123 Rue Test',
        });
      });

      // Test backward navigation
      await user.click(screen.getByTestId('prev-button'));
      
      await waitFor(() => {
        expect(screen.getByText('Étape 1 sur 2')).toBeInTheDocument();
        expect(screen.getByTestId('name-input')).toHaveValue('Jean Dupont');
        expect(screen.getByTestId('email-input')).toHaveValue('jean@example.com');
      });
    });
  });

  describe('Form Submission with API Integration', () => {
    it('should handle successful form submission with loading states', async () => {
      const user = userEvent.setup();

      // Mock successful API response
      testHelpers.mockApiSuccess({
        success: true,
        message: 'Données enregistrées avec succès',
      });

      const ApiForm = () => {
        const [loading, setLoading] = React.useState(false);
        const [message, setMessage] = React.useState('');
        const [formData, setFormData] = React.useState({ name: '', email: '' });

        const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          setLoading(true);
          setMessage('');

          try {
            const response = await fetch('/api/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(formData),
            });

            const data = await response.json();
            
            if (response.ok) {
              setMessage('Succès: ' + data.message);
            } else {
              setMessage('Erreur: ' + data.message);
            }
          } catch (error) {
            setMessage('Erreur réseau');
          } finally {
            setLoading(false);
          }
        };

        return (
          <form onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label htmlFor="name" className="block text-sm font-medium text-white">Nom</label>
              <input
                id="name"
                className="input w-full"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                disabled={loading}
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-white">Email</label>
              <input
                id="email"
                type="email"
                className="input w-full"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                disabled={loading}
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl px-6 py-3 text-base"
            >
              {loading ? 'Envoi en cours...' : 'Envoyer'}
            </button>
            {message && <div data-testid="message">{message}</div>}
          </form>
        );
      };

      render(<ApiForm />);

      // Fill form
      await user.type(screen.getByLabelText('Nom'), 'Test User');
      await user.type(screen.getByLabelText('Email'), 'test@example.com');

      // Submit form
      const submitButton = screen.getByRole('button', { name: 'Envoyer' });
      await user.click(submitButton);

      // Verify loading state
      await waitFor(() => {
        expect(screen.getByText('Envoi en cours...')).toBeInTheDocument();
        expect(submitButton).toBeDisabled();
      });

      // Verify success message
      await waitFor(() => {
        expect(screen.getByTestId('message')).toHaveTextContent('Succès: Données enregistrées avec succès');
        expect(screen.getByText('Envoyer')).toBeInTheDocument(); // Button back to normal
      });

      // Verify API was called correctly
      expect(testHelpers.mockFetch).toHaveBeenCalledWith('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'Test User', email: 'test@example.com' }),
      });
    });

    it('should handle API errors appropriately', async () => {
      const user = userEvent.setup();

      // Mock API error
      testHelpers.mockApiError('Email déjà utilisé', 422);

      const ApiForm = () => {
        const [loading, setLoading] = React.useState(false);
        const [message, setMessage] = React.useState('');

        const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          setLoading(true);

          try {
            const response = await fetch('/api/submit', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name: 'Test', email: 'existing@example.com' }),
            });

            const data = await response.json();
            
            if (!response.ok) {
              setMessage('Erreur: ' + data.message);
            }
          } catch (error) {
            setMessage('Erreur réseau');
          } finally {
            setLoading(false);
          }
        };

        return (
          <form onSubmit={handleSubmit}>
            <button 
              type="submit" 
              disabled={loading}
              className="inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl px-6 py-3 text-base"
            >
              {loading ? 'Traitement...' : 'Soumettre'}
            </button>
            {message && <div data-testid="error-message" className="text-red-400">{message}</div>}
          </form>
        );
      };

      render(<ApiForm />);

      await user.click(screen.getByRole('button'));

      await waitFor(() => {
        expect(screen.getByTestId('error-message')).toHaveTextContent('Erreur: Email déjà utilisé');
      });
    });

    it('should handle network errors gracefully', async () => {
      const user = userEvent.setup();

      // Mock network error
      testHelpers.mockNetworkError();

      const NetworkErrorForm = () => {
        const [message, setMessage] = React.useState('');

        const handleSubmit = async (e: React.FormEvent) => {
          e.preventDefault();
          
          try {
            await fetch('/api/submit', { method: 'POST' });
          } catch (error) {
            setMessage('Impossible de se connecter au serveur');
          }
        };

        return (
          <form onSubmit={handleSubmit}>
            <button 
              type="submit"
              className="inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-primary-600 hover:bg-primary-700 text-white shadow-lg hover:shadow-xl px-6 py-3 text-base"
            >
              Envoyer
            </button>
            {message && <div data-testid="network-error">{message}</div>}
          </form>
        );
      };

      render(<NetworkErrorForm />);

      await user.click(screen.getByRole('button'));

      await waitFor(() => {
        expect(screen.getByTestId('network-error')).toHaveTextContent('Impossible de se connecter au serveur');
      });
    });
  });

  describe('Form Accessibility Integration', () => {
    it('should maintain proper focus management throughout form interaction', async () => {
      const user = userEvent.setup();

      const AccessibleForm = () => (
        <form>
          <Input label="Premier champ" data-testid="first-input" />
          <Input label="Deuxième champ" data-testid="second-input" />
          <Button type="submit">Valider</Button>
        </form>
      );

      render(<AccessibleForm />);

      // Test tab navigation
      const firstInput = screen.getByTestId('first-input');
      const secondInput = screen.getByTestId('second-input');
      const submitButton = screen.getByRole('button');

      // Focus should start at first input when tabbing
      await user.tab();
      expect(document.activeElement).toBe(firstInput);

      await user.tab();
      expect(document.activeElement).toBe(secondInput);

      await user.tab();
      expect(document.activeElement).toBe(submitButton);
    });

    it('should announce errors to screen readers', async () => {
      const user = userEvent.setup();

      const FormWithErrors = () => {
        const [error, setError] = React.useState('');
        const [value, setValue] = React.useState('');

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
          const newValue = e.target.value;
          setValue(newValue);
          
          if (newValue && newValue.length < 5) {
            setError('Minimum 5 caractères requis');
          } else {
            setError('');
          }
        };

        return (
          <div className="space-y-2">
            <label htmlFor="validation-field" className="block text-sm font-medium text-white">
              Champ avec validation
            </label>
            <input
              id="validation-field"
              className="input w-full"
              value={value}
              onChange={handleChange}
              aria-describedby={error ? 'field-error' : undefined}
              aria-invalid={error ? 'true' : 'false'}
            />
            {error && (
              <div id="field-error" className="text-red-400 text-sm" role="alert">
                {error}
              </div>
            )}
          </div>
        );
      };

      render(<FormWithErrors />);

      const input = screen.getByLabelText('Champ avec validation');
      
      // Type insufficient text
      await user.type(input, 'abc');
      
      await waitFor(() => {
        const errorMessage = screen.getByText('Minimum 5 caractères requis');
        expect(errorMessage).toBeInTheDocument();
        expect(errorMessage).toHaveClass('text-red-400');
      });

      // Complete the field properly
      await user.clear(input);
      await user.type(input, 'abcdef');

      await waitFor(() => {
        expect(screen.queryByText('Minimum 5 caractères requis')).not.toBeInTheDocument();
      });
    });
  });
});

// Add React import at the top since we're using React hooks in JSX
const React = require('react');