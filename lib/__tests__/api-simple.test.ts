import { apiService } from '../api';

// Mock fetch globally
const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('ApiService - Simple Tests', () => {
  beforeEach(() => {
    mockFetch.mockClear();
    apiService.setAccessToken(null);
  });

  describe('getInstance and token management', () => {
    it('should return singleton instance', () => {
      const instance1 = apiService;
      const instance2 = apiService;
      expect(instance1).toBe(instance2);
    });

    it('should set and get access token', () => {
      const token = 'test-token';
      apiService.setAccessToken(token);
      expect(apiService.getAccessToken()).toBe(token);
    });

    it('should handle null token', () => {
      apiService.setAccessToken(null);
      expect(apiService.getAccessToken()).toBeNull();
    });
  });

  describe('HTTP methods', () => {
    it('should make GET request', async () => {
      const mockData = { id: 1, name: 'test' };
      const mockResponse = new Response(JSON.stringify(mockData), { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await apiService.get('/test');

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.any(Object));
      expect(result).toEqual(mockData);
    });

    it('should make POST request with data', async () => {
      const mockData = { success: true };
      const postData = { name: 'test' };
      const mockResponse = new Response(JSON.stringify(mockData), { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await apiService.post('/test', postData);

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.objectContaining({
        method: 'POST',
        body: JSON.stringify(postData)
      }));
      expect(result).toEqual(mockData);
    });

    it('should make PUT request', async () => {
      const mockData = { updated: true };
      const putData = { name: 'updated' };
      const mockResponse = new Response(JSON.stringify(mockData), { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await apiService.put('/test', putData);

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.objectContaining({
        method: 'PUT',
        body: JSON.stringify(putData)
      }));
      expect(result).toEqual(mockData);
    });

    it('should make DELETE request', async () => {
      const mockData = { deleted: true };
      const mockResponse = new Response(JSON.stringify(mockData), { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);

      const result = await apiService.delete('/test');

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.objectContaining({
        method: 'DELETE'
      }));
      expect(result).toEqual(mockData);
    });
  });

  describe('Error handling', () => {
    it('should throw error on non-ok GET response', async () => {
      const mockResponse = new Response('Bad Request', { status: 400 });
      mockFetch.mockResolvedValue(mockResponse);

      await expect(apiService.get('/test')).rejects.toEqual({
        message: 'Bad Request',
        status: 400,
      });
    });

    it('should throw error on non-ok POST response', async () => {
      const mockResponse = new Response('Server Error', { status: 500 });
      mockFetch.mockResolvedValue(mockResponse);

      await expect(apiService.post('/test', {})).rejects.toEqual({
        message: 'Server Error',
        status: 500,
      });
    });
  });

  describe('Request configuration', () => {
    it('should include Authorization header when token is set', async () => {
      const mockResponse = new Response('{}', { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);
      apiService.setAccessToken('test-token');

      await apiService.apiFetch('/test');

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.objectContaining({
        headers: expect.objectContaining({
          'Authorization': 'Bearer test-token',
        }),
      }));
    });

    it('should not include Authorization header without token', async () => {
      const mockResponse = new Response('{}', { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);
      apiService.setAccessToken(null);

      await apiService.apiFetch('/test');

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.objectContaining({
        headers: expect.not.objectContaining({
          'Authorization': expect.any(String),
        }),
      }));
    });

    it('should include credentials in requests', async () => {
      const mockResponse = new Response('{}', { status: 200 });
      mockFetch.mockResolvedValue(mockResponse);

      await apiService.apiFetch('/test');

      expect(mockFetch).toHaveBeenCalledWith('http://localhost:5000/api/test', expect.objectContaining({
        credentials: 'include',
      }));
    });
  });
});