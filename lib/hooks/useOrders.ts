import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { apiService } from '@/lib/api';

export interface Order {
  id: string;
  kit_id: string;
  kit: {
    name: string;
    description: string;
    image_url?: string;
  };
  status: 'pending' | 'approved' | 'served' | 'cancelled';
  redemption_code?: string;
  requested_at: string;
  approved_at?: string;
  served_at?: string;
}

export interface CreateOrderData {
  kit_id: string;
}

// Hook pour récupérer les commandes de l'utilisateur connecté
export function useMyOrders() {
  return useQuery({
    queryKey: ['orders', 'my'],
    queryFn: () => apiService.get<Order[]>('/orders/my-orders'),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

// Hook pour créer une nouvelle commande
export function useCreateOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOrderData) => 
      apiService.post<Order>('/orders', data),
    onSuccess: () => {
      // Invalider le cache des commandes pour forcer le refresh
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

// Hook pour récupérer une commande spécifique
export function useOrder(orderId: string) {
  return useQuery({
    queryKey: ['orders', orderId],
    queryFn: () => apiService.get<Order>(`/orders/${orderId}`),
    enabled: !!orderId,
  });
}