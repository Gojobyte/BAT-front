const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

interface ApiError {
  message: string;
  status: number;
}

class ApiService {
  private static instance: ApiService;
  private accessToken: string | null = null;
  private refreshTimeout: NodeJS.Timeout | null = null;

  private constructor() {
    // Restaurer le token depuis le localStorage au démarrage
    if (typeof window !== 'undefined') {
      const storedToken = localStorage.getItem('access_token');
      const storedExpiry = localStorage.getItem('token_expiry');
      
      if (storedToken && storedExpiry) {
        const expiryTime = new Date(storedExpiry).getTime();
        const now = new Date().getTime();
        
        // Si le token n'a pas expiré, le restaurer
        if (expiryTime > now) {
          this.accessToken = storedToken;
          this.scheduleTokenRefresh(expiryTime - now);
        } else {
          // Token expiré, le supprimer
          this.clearStoredToken();
        }
      }
    }
  }

  static getInstance(): ApiService {
    if (!ApiService.instance) {
      ApiService.instance = new ApiService();
    }
    return ApiService.instance;
  }

  setAccessToken(token: string | null) {
    this.accessToken = token;
    
    if (typeof window !== 'undefined') {
      if (token) {
        // Sauvegarder le token et calculer son expiration (2h par défaut)
        const expiryTime = new Date(Date.now() + 2 * 60 * 60 * 1000); // 2 heures
        localStorage.setItem('access_token', token);
        localStorage.setItem('token_expiry', expiryTime.toISOString());
        
        // Programmer le refresh automatique à 90% de la durée (1h48min)
        this.scheduleTokenRefresh(1.8 * 60 * 60 * 1000); // 1h48min
      } else {
        this.clearStoredToken();
      }
    }
  }

  private clearStoredToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('access_token');
      localStorage.removeItem('token_expiry');
    }
    if (this.refreshTimeout) {
      clearTimeout(this.refreshTimeout);
      this.refreshTimeout = null;
    }
  }

  private scheduleTokenRefresh(delayMs: number) {
    if (this.refreshTimeout) {
      clearTimeout(this.refreshTimeout);
    }
    
    this.refreshTimeout = setTimeout(async () => {
      try {
        console.log('Refreshing token automatically...');
        const refreshResponse = await fetch(`${API_BASE_URL}/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
        });

        if (refreshResponse.ok) {
          const { access_token } = await refreshResponse.json();
          this.setAccessToken(access_token);
          console.log('Token refreshed successfully');
        }
      } catch (error) {
        console.error('Failed to refresh token automatically:', error);
      }
    }, delayMs);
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