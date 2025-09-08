const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiError {
  message: string;
  status: number;
}

class ApiService {
  private static instance: ApiService;
  private accessToken: string | null = null;

  private constructor() {}

  static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  setAccessToken(token: string | null) {
    this.accessToken = token;
  }

  getAccessToken(): string | null {
    return this.accessToken;
  }

  async apiFetch(path: string, init: RequestInit = {}): Promise<Response> {
    const url = `${API_BASE_URL}${path}`;
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(init.headers as Record<string, string>),
    };

    if (this.accessToken) {
      headers['Authorization'] = `Bearer ${this.accessToken}`;
    }

    const config: RequestInit = {
      credentials: 'include',
      ...init,
      headers,
    };

    let response = await fetch(url, config);

    if (response.status === 401 && this.accessToken) {
      try {
        const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
        });

        if (refreshResponse.ok) {
          const { access_token } = await refreshResponse.json();
          this.setAccessToken(access_token);
          
          headers['Authorization'] = `Bearer ${access_token}`;
          response = await fetch(url, { ...config, headers });
        } else {
          this.setAccessToken(null);
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/login';
          }
        }
      } catch (error) {
        this.setAccessToken(null);
        if (typeof window !== 'undefined') {
          window.location.href = '/auth/login';
        }
      }
    }

    return response;
  }

  async get<T>(path: string): Promise<T> {
    const response = await this.apiFetch(path);
    if (!response.ok) {
      const error: ApiError = {
        message: await response.text(),
        status: response.status,
      };
      throw error;
    }
    return response.json();
  }

  async post<T>(path: string, data?: any): Promise<T> {
    const response = await this.apiFetch(path, {
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
    
    if (!response.ok) {
      const error: ApiError = {
        message: await response.text(),
        status: response.status,
      };
      throw error;
    }
    return response.json();
  }

  async put<T>(path: string, data?: any): Promise<T> {
    const response = await this.apiFetch(path, {
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
    
    if (!response.ok) {
      const error: ApiError = {
        message: await response.text(),
        status: response.status,
      };
      throw error;
    }
    return response.json();
  }

  async delete<T>(path: string): Promise<T> {
    const response = await this.apiFetch(path, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      const error: ApiError = {
        message: await response.text(),
        status: response.status,
      };
      throw error;
    }
    return response.json();
  }
}

export const apiService = ApiService.getInstance();
export const apiFetch = (path: string, init?: RequestInit) => apiService.apiFetch(path, init);