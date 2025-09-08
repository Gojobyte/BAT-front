import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Kit } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { formatPrice, formatDate } from '@/lib/utils';
import { Package, Clock, CheckCircle, ArrowLeft } from 'lucide-react';

interface KitDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: KitDetailPageProps): Promise<Metadata> {
  const kit = await getKit(params.slug);
  
  if (!kit) {
    return {
      title: 'Kit non trouvé',
    };
  }

  return {
    title: kit.title,
    description: kit.description,
    openGraph: {
      title: kit.title,
      description: kit.description,
      images: kit.image_url ? [kit.image_url] : [],
    },
  };
}

async function getKit(slug: string): Promise<Kit | null> {
  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/kits/${slug}`, {
      next: { revalidate: 3600 },
    });
    
    if (!response.ok) {
      return null;
    }
    
    return response.json();
  } catch (error) {
    console.error('Error fetching kit:', error);
    return null;
  }
}

export default async function KitDetailPage({ params }: KitDetailPageProps) {
  const kit = await getKit(params.slug);

  if (!kit) {
    notFound();
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link href="/kits" className="inline-flex items-center text-primary-400 hover:text-primary-300 mb-4">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour aux kits
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <div className="relative h-96 rounded-2xl overflow-hidden bg-dark-800 mb-6">
            {kit.image_url ? (
              <Image
                src={kit.image_url}
                alt={kit.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Package className="w-24 h-24 text-dark-600" />
              </div>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                kit.is_available 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-red-600 text-white'
              }`}>
                {kit.is_available ? 'Disponible' : 'Indisponible'}
              </span>
              <span className="text-gray-400">
                Catégorie: {kit.category}
              </span>
            </div>

            {kit.stock_quantity && (
              <p className="text-gray-400">
                Stock disponible: {kit.stock_quantity} unités
              </p>
            )}
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-bold mb-4">{kit.title}</h1>
          
          {kit.price && (
            <div className="text-3xl font-bold text-primary-400 mb-6">
              {formatPrice(kit.price)}
            </div>
          )}

          <div className="prose prose-invert max-w-none mb-8">
            <p className="text-gray-300 leading-relaxed">
              {kit.description}
            </p>
          </div>

          <Card className="mb-8">
            <h3 className="text-xl font-semibold mb-4 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2 text-primary-400" />
              Ce kit comprend :
            </h3>
            <ul className="space-y-2 text-gray-300">
              <li>• Produits de première nécessité</li>
              <li>• Livraison gratuite à domicile</li>
              <li>• Support client dédié</li>
              <li>• Garantie satisfaction</li>
            </ul>
          </Card>

          <div className="flex items-center space-x-4 mb-8 text-gray-400">
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              Livraison 24-48h
            </span>
            <span>
              Mis à jour le {formatDate(kit.updated_at)}
            </span>
          </div>

          <div className="space-y-4">
            <Button 
              className="w-full"
              disabled={!kit.is_available}
              size="lg"
            >
              {kit.is_available ? 'Demander ce kit' : 'Kit indisponible'}
            </Button>
            
            <Link href="/eligibilite" className="block">
              <Button variant="secondary" className="w-full" size="lg">
                Vérifier mon éligibilité
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}