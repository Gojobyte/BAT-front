import Link from 'next/link';
import Image from 'next/image';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Kit } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import { Package, Clock } from 'lucide-react';

interface KitCardProps {
  kit: Kit;
}

export function KitCard({ kit }: KitCardProps) {
  return (
    <Card hover className="group">
      <div className="relative h-48 mb-4 rounded-xl overflow-hidden bg-dark-800">
        {kit.image_url ? (
          <Image
            src={kit.image_url}
            alt={kit.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Package className="w-16 h-16 text-dark-600" />
          </div>
        )}
        
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            kit.is_available 
              ? 'bg-primary-600 text-white' 
              : 'bg-red-600 text-white'
          }`}>
            {kit.is_available ? 'Disponible' : 'Indisponible'}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-400 transition-colors">
            {kit.title}
          </h3>
          <p className="text-gray-400 text-sm line-clamp-3">
            {kit.short_description || kit.description}
          </p>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-400">
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            Livraison 24-48h
          </span>
          {kit.price && (
            <span className="text-primary-400 font-semibold">
              {formatPrice(kit.price)}
            </span>
          )}
        </div>

        <div className="pt-4 border-t border-white/10">
          <Link href={`/kits/${kit.slug}`} className="block">
            <Button 
              variant={kit.is_available ? 'primary' : 'secondary'} 
              className="w-full"
              disabled={!kit.is_available}
            >
              {kit.is_available ? 'Demander ce kit' : 'Indisponible'}
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  );
}