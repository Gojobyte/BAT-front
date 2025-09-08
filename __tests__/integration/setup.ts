/**
 * Configuration et utilitaires pour les tests d'intégration
 */
import '@testing-library/jest-dom';

// Mock global fetch
const mockFetch = jest.fn();
global.fetch = mockFetch;

// Mock Next.js router
const mockPush = jest.fn();
const mockReplace = jest.fn();
const mockBack = jest.fn();

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: mockPush,
    replace: mockReplace,
    back: mockBack,
  }),
  usePathname: jest.fn(() => '/'),
  useSearchParams: jest.fn(() => new URLSearchParams()),
}));

// Mock Next.js Image
jest.mock('next/image', () => {
  return function MockImage({ src, alt, fill, ...props }: any) {
    return React.createElement('img', { src, alt, ...(fill ? {} : props) });
  };
});

// Mock Next.js Link
jest.mock('next/link', () => {
  return function MockLink({ children, href, ...props }: any) {
    return React.createElement('a', { href, ...props }, children);
  };
});

// Mock utilities
jest.mock('@/lib/utils', () => ({
  cn: jest.fn((...args) => args.filter(Boolean).join(' ')),
  formatPrice: jest.fn((price: number) => `€${price.toFixed(2)}`),
  formatDate: jest.fn((date) => new Date(date).toLocaleDateString('fr-FR')),
  truncate: jest.fn((text, length = 100) => text.length <= length ? text : text.slice(0, length) + '...'),
}));

// Mock window.alert and confirm
Object.defineProperty(window, 'alert', {
  writable: true,
  value: jest.fn(),
});

Object.defineProperty(window, 'confirm', {
  writable: true,
  value: jest.fn(() => true),
});

// Helper functions for integration tests
export const testHelpers = {
  mockFetch,
  mockRouter: {
    push: mockPush,
    replace: mockReplace,
    back: mockBack,
  },
  
  // Reset all mocks
  resetAllMocks: () => {
    mockFetch.mockClear();
    mockPush.mockClear();
    mockReplace.mockClear();
    mockBack.mockClear();
    jest.clearAllMocks();
  },

  // Mock successful API response
  mockApiSuccess: (data: any, delay: number = 100) => {
    mockFetch.mockImplementationOnce(
      () => new Promise(resolve => 
        setTimeout(() => resolve({
          ok: true,
          json: () => Promise.resolve(data),
        }), delay)
      )
    );
  },

  // Mock API error
  mockApiError: (error: string, status: number = 400) => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      status,
      json: () => Promise.resolve({ success: false, message: error }),
    });
  },

  // Mock network error
  mockNetworkError: () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));
  },

  // Wait for async operations
  waitFor: async (callback: () => void | Promise<void>, timeout = 5000) => {
    const startTime = Date.now();
    while (Date.now() - startTime < timeout) {
      try {
        await callback();
        return;
      } catch (error) {
        await new Promise(resolve => setTimeout(resolve, 100));
      }
    }
    throw new Error(`Timeout after ${timeout}ms`);
  },
};

// Common test data
export const testData = {
  validPharmacy: {
    pharmacyName: 'Pharmacie Test',
    licenseNumber: 'LIC-123456',
    taxNumber: 'TAX-789',
    establishedDate: '2020-01-01',
    address: {
      street: '123 Rue de Test',
      city: 'N\'Djamena',
      region: 'N\'Djamena',
      country: 'Tchad',
      postalCode: '1234',
    },
    contact: {
      name: 'Dr. Jean Test',
      position: 'Pharmacien Titulaire',
      phone: '+235 66 12 34 56',
      email: 'test@pharmacie.td',
    },
    specializations: ['generale', 'pediatrie'],
    creditLimit: 1000000,
    paymentTerms: 30,
  },

  validKit: {
    id: '1',
    slug: 'kit-hygiene-test',
    title: 'Kit Hygiène Test',
    description: 'Kit de test pour les tests d\'intégration',
    short_description: 'Kit de test',
    image_url: '/test-image.jpg',
    category: 'hygiene',
    price: 25.50,
    is_available: true,
    stock_quantity: 10,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z',
  },
};