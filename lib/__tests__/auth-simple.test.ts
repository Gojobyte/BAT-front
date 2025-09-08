import { authService } from '../auth';
import { apiService } from '../api';

// Mock apiService
jest.mock('../api', () => ({
  apiService: {
    post: jest.fn(),
    get: jest.fn(),
    setAccessToken: jest.fn(),
    getAccessToken: jest.fn(),
  },
}));

// Mock fetch for refreshToken test
const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('AuthService - Simple Tests', () => {
  const mockApiService = apiService as jest.Mocked<typeof apiService>;

  beforeEach(() => {
    jest.clearAllMocks();
    mockFetch.mockClear();
  });

  describe('login', () => {
    it('should login successfully and set access token', async () => {
      const loginData = { email: 'test@example.com', password: 'password' };
      const authResponse = {
        access_token: 'test-token',
        user: {
          id: '1',
          email: 'test@example.com',
          first_name: 'Test',
          last_name: 'User',
          role: 'user',
          created_at: '2024-01-01T00:00:00Z',
        },
      };

      mockApiService.post.mockResolvedValue(authResponse);

      const result = await authService.login(loginData);

      expect(mockApiService.post).toHaveBeenCalledWith('/auth/login', loginData);
      expect(mockApiService.setAccessToken).toHaveBeenCalledWith('test-token');
      expect(result).toEqual(authResponse);
    });

    it('should throw error on login failure', async () => {
      const loginData = { email: 'test@example.com', password: 'wrong-password' };
      const error = new Error('Invalid credentials');

      mockApiService.post.mockRejectedValue(error);

      await expect(authService.login(loginData)).rejects.toThrow('Invalid credentials');
      expect(mockApiService.setAccessToken).not.toHaveBeenCalled();
    });
  });

  describe('register', () => {
    it('should register successfully and set access token', async () => {
      const registerData = {
        email: 'newuser@example.com',
        password: 'password',
        first_name: 'New',
        last_name: 'User',
      };
      const authResponse = {
        access_token: 'new-token',
        user: {
          id: '2',
          email: 'newuser@example.com',
          first_name: 'New',
          last_name: 'User',
          role: 'user',
          created_at: '2024-01-01T00:00:00Z',
        },
      };

      mockApiService.post.mockResolvedValue(authResponse);

      const result = await authService.register(registerData);

      expect(mockApiService.post).toHaveBeenCalledWith('/auth/register', registerData);
      expect(mockApiService.setAccessToken).toHaveBeenCalledWith('new-token');
      expect(result).toEqual(authResponse);
    });
  });

  describe('getMe', () => {
    it('should get current user successfully', async () => {
      const user = {
        id: '1',
        email: 'test@example.com',
        first_name: 'Test',
        last_name: 'User',
        role: 'admin',
        created_at: '2024-01-01T00:00:00Z',
      };

      mockApiService.get.mockResolvedValue(user);

      const result = await authService.getMe();

      expect(mockApiService.get).toHaveBeenCalledWith('/auth/me');
      expect(result).toEqual(user);
    });

    it('should throw error if user fetch fails', async () => {
      const error = new Error('Unauthorized');
      mockApiService.get.mockRejectedValue(error);

      await expect(authService.getMe()).rejects.toThrow('Unauthorized');
    });
  });

  describe('refreshToken', () => {
    beforeEach(() => {
      process.env.NEXT_PUBLIC_API_URL = 'http://localhost:5000/api';
    });

    it('should refresh token successfully', async () => {
      const mockResponse = {
        ok: true,
        json: () => Promise.resolve({ access_token: 'new-access-token' }),
      };
      mockFetch.mockResolvedValue(mockResponse);

      const result = await authService.refreshToken();

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/auth/refresh', {
        method: 'POST',
        credentials: 'include',
      });
      expect(mockApiService.setAccessToken).toHaveBeenCalledWith('new-access-token');
      expect(result).toBe('new-access-token');
    });

    it('should throw error on refresh failure', async () => {
      const mockResponse = {
        ok: false,
        status: 401,
      };
      mockFetch.mockResolvedValue(mockResponse);

      await expect(authService.refreshToken()).rejects.toThrow('Failed to refresh token');
      expect(mockApiService.setAccessToken).not.toHaveBeenCalled();
    });
  });

  describe('isAuthenticated', () => {
    it('should return true when access token exists', () => {
      mockApiService.getAccessToken.mockReturnValue('some-token');

      const result = authService.isAuthenticated();

      expect(result).toBe(true);
      expect(mockApiService.getAccessToken).toHaveBeenCalled();
    });

    it('should return false when access token is null', () => {
      mockApiService.getAccessToken.mockReturnValue(null);

      const result = authService.isAuthenticated();

      expect(result).toBe(false);
      expect(mockApiService.getAccessToken).toHaveBeenCalled();
    });
  });

  describe('logout', () => {
    it('should clear token on logout', async () => {
      mockApiService.post.mockResolvedValue({});

      await authService.logout();

      expect(mockApiService.post).toHaveBeenCalledWith('/auth/logout');
      expect(mockApiService.setAccessToken).toHaveBeenCalledWith(null);
    });

    it('should clear token even if API call fails', async () => {
      // Use a simpler approach - test that setAccessToken is called even if post fails
      let postCalled = false;
      mockApiService.post.mockImplementation(() => {
        postCalled = true;
        throw new Error('Server error');
      });

      // The logout function will throw but setAccessToken should still be called due to finally block
      await expect(authService.logout()).rejects.toThrow('Server error');

      expect(postCalled).toBe(true);
      expect(mockApiService.setAccessToken).toHaveBeenCalledWith(null);
      
      // Reset the mock
      mockApiService.post.mockReset();
    });
  });
});