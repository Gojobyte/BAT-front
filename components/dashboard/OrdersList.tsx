'use client';

import { useMyOrders } from '@/lib/hooks/useOrders';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Package, Clock, CheckCircle, XCircle, Calendar } from 'lucide-react';

const statusConfig = {
  pending: {
    label: 'En attente',
    color: 'bg-yellow-600' as const,
    icon: Clock,
  },
  approved: {
    label: 'Approuvé',
    color: 'bg-blue-600' as const,
    icon: CheckCircle,
  },
  served: {
    label: 'Servi',
    color: 'bg-green-600' as const,
    icon: CheckCircle,
  },
  cancelled: {
    label: 'Annulé',
    color: 'bg-red-600' as const,
    icon: XCircle,
  },
};

export function OrdersList() {
  const { data: orders = [], isLoading, error } = useMyOrders();

  if (isLoading) {
    return (
      <Card>
        <div className="text-center py-8">
          <div className="animate-spin w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Chargement de vos commandes...</p>
        </div>
      </Card>
    );
  }

  if (error) {
    return (
      <Card>
        <div className="text-center py-8 text-red-400">
          <XCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>Erreur lors du chargement des commandes</p>
        </div>
      </Card>
    );
  }

  if (orders.length === 0) {
    return (
      <Card>
        <div className="text-center py-8 text-gray-400">
          <Package className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <p>Aucune commande pour le moment</p>
        </div>
      </Card>
    );
  }

  return (
    <Card>
      <h2 className="text-2xl font-semibold mb-6">Mes commandes</h2>
      
      <div className="space-y-4">
        {orders.map((order) => {
          const config = statusConfig[order.status];
          const Icon = config.icon;
          
          return (
            <div
              key={order.id}
              className="flex items-center justify-between p-4 bg-dark-800 rounded-xl"
            >
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 ${config.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">{order.kit.name}</h3>
                  <p className="text-gray-400 text-sm">
                    {order.kit.description}
                  </p>
                  <div className="flex items-center mt-1 text-xs text-gray-500">
                    <Calendar className="w-3 h-3 mr-1" />
                    Demandé le {new Date(order.requested_at).toLocaleDateString('fr-FR')}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <Badge variant="secondary" className={config.color}>
                  {config.label}
                </Badge>
                {order.redemption_code && (
                  <div className="mt-2 text-xs">
                    <span className="text-gray-400">Code: </span>
                    <span className="font-mono text-primary-400">{order.redemption_code}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}