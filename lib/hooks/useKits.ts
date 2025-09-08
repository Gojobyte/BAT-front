import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/lib/api';

export interface Kit {
  id: string;
  name: string;
  slug: string;
  description: string;
  short_description?: string;
  image_url?: string;
  status: 'active' | 'inactive';
  stock: number;
  price?: number;
  created_at: string;
  updated_at: string;
}

// Hook pour récupérer tous les kits publics
export function useKits() {
  return useQuery({
    queryKey: ['kits'],
    queryFn: async () => {
      const response = await apiService.get<{success: boolean, kits: Kit[]}>('/kits');
      return response.kits || [];
    },
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

// Hook pour récupérer un kit par son slug
export function useKit(slug: string) {
  return useQuery({
    queryKey: ['kits', slug],
    queryFn: () => apiService.get<Kit>(`/kits/${slug}`),
    enabled: !!slug,
  });
}