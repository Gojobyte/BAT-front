'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { 
  Package, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Truck, 
  Plus,
  FileText,
  CreditCard,
  AlertTriangle,
  Eye,
  Filter
} from 'lucide-react';
import Link from 'next/link';

interface Pharmacy {
  _id: string;
  pharmacyName: string;
  licenseNumber: string;
  verificationStatus: 'pending' | 'verified' | 'rejected';
  status: 'active' | 'inactive' | 'suspended';
  creditLimit: number;
  currentDebt: number;
  paymentTerms: number;
  address: {
    street: string;
    city: string;
    region: string;
  };
}

interface PharmaRequest {
  _id: string;
  items: Array<{
    name: string;
    quantity: number;
    unit: string;
    estimatedCost?: number;
  }>;
  estimatedTotal: number;
  quotedTotal?: number;
  finalTotal?: number;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  status: 'pending' | 'quoted' | 'approved' | 'rejected' | 'in_preparation' | 'shipped' | 'delivered';
  trackingNumber?: string;
  paymentStatus: 'pending' | 'partial' | 'paid' | 'overdue';
  paymentDueDate?: string;
  createdAt: string;
  expectedDeliveryDate?: string;
}

interface PharmacyDashboardProps {
  pharmacy: Pharmacy;
  initialRequests: PharmaRequest[];
  totalRequests: number;
}

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  quoted: 'bg-blue-100 text-blue-800 border-blue-200',
  approved: 'bg-green-100 text-green-800 border-green-200',
  rejected: 'bg-red-100 text-red-800 border-red-200',
  in_preparation: 'bg-purple-100 text-purple-800 border-purple-200',
  shipped: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  delivered: 'bg-emerald-100 text-emerald-800 border-emerald-200'
};

const STATUS_LABELS = {
  pending: 'En attente',
  quoted: 'Devis reçu',
  approved: 'Approuvée',
  rejected: 'Rejetée',
  in_preparation: 'En préparation',
  shipped: 'Expédiée',
  delivered: 'Livrée'
};

const PRIORITY_COLORS = {
  low: 'text-gray-400',
  normal: 'text-blue-400',
  high: 'text-orange-400',
  urgent: 'text-red-400'
};

const PRIORITY_LABELS = {
  low: 'Faible',
  normal: 'Normale',
  high: 'Élevée',
  urgent: 'Urgente'
};

export default function PharmacyDashboard({ pharmacy, initialRequests, totalRequests }: PharmacyDashboardProps) {
  const [requests, setRequests] = useState<PharmaRequest[]>(initialRequests);
  const [filter, setFilter] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Calculer les statistiques
  const stats = {
    total: totalRequests,
    pending: requests.filter(r => ['pending', 'quoted'].includes(r.status)).length,
    inProgress: requests.filter(r => ['approved', 'in_preparation', 'shipped'].includes(r.status)).length,
    delivered: requests.filter(r => r.status === 'delivered').length,
    overdue: requests.filter(r => r.paymentStatus === 'overdue').length
  };

  const filteredRequests = filter === 'all' 
    ? requests 
    : requests.filter(r => r.status === filter);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XAF',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4" />;
      case 'quoted':
        return <FileText className="w-4 h-4" />;
      case 'approved':
        return <CheckCircle className="w-4 h-4" />;
      case 'rejected':
        return <XCircle className="w-4 h-4" />;
      case 'in_preparation':
        return <Package className="w-4 h-4" />;
      case 'shipped':
        return <Truck className="w-4 h-4" />;
      case 'delivered':
        return <CheckCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Alerte de vérification */}
      {pharmacy.verificationStatus !== 'verified' && (
        <Card className="border-yellow-600/30 bg-yellow-900/20">
          <div className="flex items-start space-x-3 p-4">
            <AlertTriangle className="w-6 h-6 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-yellow-300">
                {pharmacy.verificationStatus === 'pending' ? 'Profil en cours de vérification' : 'Profil rejeté'}
              </h3>
              <p className="text-yellow-200 text-sm mt-1">
                {pharmacy.verificationStatus === 'pending' 
                  ? 'Votre profil est en cours de vérification par notre équipe. Vous pourrez passer des commandes une fois vérifié.'
                  : 'Votre profil a été rejeté. Veuillez contacter notre équipe pour plus d\'informations.'
                }
              </p>
              {pharmacy.verificationStatus === 'pending' && (
                <Link href="/pharmacie/documents">
                  <Button size="sm" className="mt-3">
                    Gérer les documents
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </Card>
      )}

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Total demandes</p>
              <p className="text-2xl font-bold">{stats.total}</p>
            </div>
            <Package className="w-8 h-8 text-primary-400" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">En attente</p>
              <p className="text-2xl font-bold">{stats.pending}</p>
            </div>
            <Clock className="w-8 h-8 text-yellow-400" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">En cours</p>
              <p className="text-2xl font-bold">{stats.inProgress}</p>
            </div>
            <Truck className="w-8 h-8 text-blue-400" />
          </div>
        </Card>

        <Card className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Livrées</p>
              <p className="text-2xl font-bold">{stats.delivered}</p>
            </div>
            <CheckCircle className="w-8 h-8 text-green-400" />
          </div>
        </Card>
      </div>

      {/* Informations crédit et paiement */}
      {pharmacy.creditLimit > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <CreditCard className="w-6 h-6 text-primary-400" />
              <div>
                <p className="text-sm text-gray-400">Limite de crédit</p>
                <p className="text-lg font-semibold">{formatCurrency(pharmacy.creditLimit)}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <AlertTriangle className="w-6 h-6 text-orange-400" />
              <div>
                <p className="text-sm text-gray-400">Dette actuelle</p>
                <p className="text-lg font-semibold">{formatCurrency(pharmacy.currentDebt)}</p>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center space-x-3">
              <Clock className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-sm text-gray-400">Crédit disponible</p>
                <p className="text-lg font-semibold">
                  {formatCurrency(pharmacy.creditLimit - pharmacy.currentDebt)}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Actions rapides */}
      <div className="flex flex-wrap gap-4">
        {pharmacy.verificationStatus === 'verified' && (
          <Link href="/pharmacie/nouvelle-demande">
            <Button className="flex items-center space-x-2">
              <Plus className="w-4 h-4" />
              <span>Nouvelle demande</span>
            </Button>
          </Link>
        )}
        
        <Link href="/pharmacie/demandes">
          <Button variant="secondary" className="flex items-center space-x-2">
            <Eye className="w-4 h-4" />
            <span>Voir toutes les demandes</span>
          </Button>
        </Link>

        <Link href="/pharmacie/profil">
          <Button variant="secondary" className="flex items-center space-x-2">
            <FileText className="w-4 h-4" />
            <span>Gérer le profil</span>
          </Button>
        </Link>
      </div>

      {/* Liste des demandes récentes */}
      <Card>
        <div className="p-6 border-b border-gray-700">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Demandes récentes</h2>
            <div className="flex items-center space-x-3">
              <Filter className="w-4 h-4 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-dark-700 border border-gray-600 rounded px-3 py-1 text-sm"
              >
                <option value="all">Toutes</option>
                <option value="pending">En attente</option>
                <option value="quoted">Devis reçu</option>
                <option value="approved">Approuvées</option>
                <option value="shipped">Expédiées</option>
                <option value="delivered">Livrées</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-700">
          {filteredRequests.length === 0 ? (
            <div className="p-8 text-center text-gray-400">
              <Package className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Aucune demande trouvée</p>
            </div>
          ) : (
            filteredRequests.map((request) => (
              <div key={request._id} className="p-6">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <Badge className={`flex items-center space-x-1 ${STATUS_COLORS[request.status]}`}>
                        {getStatusIcon(request.status)}
                        <span>{STATUS_LABELS[request.status]}</span>
                      </Badge>
                      
                      <span className={`text-sm ${PRIORITY_COLORS[request.priority]}`}>
                        {PRIORITY_LABELS[request.priority]}
                      </span>
                      
                      {request.trackingNumber && (
                        <span className="text-sm text-gray-400">
                          #{request.trackingNumber}
                        </span>
                      )}
                    </div>

                    <div className="text-sm text-gray-400">
                      {request.items.length} médicament(s) - {formatDate(request.createdAt)}
                    </div>

                    <div className="flex items-center space-x-4 text-sm">
                      <span>
                        Estimé: <strong>{formatCurrency(request.estimatedTotal)}</strong>
                      </span>
                      {request.quotedTotal && (
                        <span>
                          Devis: <strong>{formatCurrency(request.quotedTotal)}</strong>
                        </span>
                      )}
                      {request.finalTotal && (
                        <span className="text-primary-400">
                          Final: <strong>{formatCurrency(request.finalTotal)}</strong>
                        </span>
                      )}
                    </div>

                    {request.expectedDeliveryDate && (
                      <div className="text-sm text-blue-400">
                        Livraison prévue: {formatDate(request.expectedDeliveryDate)}
                      </div>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <Link href={`/pharmacie/demandes/${request._id}`}>
                      <Button size="sm" variant="secondary">
                        Détails
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {filteredRequests.length > 0 && (
          <div className="p-6 border-t border-gray-700">
            <Link href="/pharmacie/demandes">
              <Button variant="secondary" className="w-full">
                Voir toutes les demandes ({totalRequests})
              </Button>
            </Link>
          </div>
        )}
      </Card>
    </div>
  );
}