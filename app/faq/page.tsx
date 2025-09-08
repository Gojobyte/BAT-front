'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { Input } from '@/components/ui/Input';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export default function FAQPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [openItems, setOpenItems] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const faqs: FAQItem[] = [
    {
      id: '1',
      category: 'Éligibilité',
      question: 'Qui peut bénéficier des services de Bienvenue à Tous ?',
      answer: 'Nos services s\'adressent à toutes les personnes en situation de précarité ou ayant des difficultés financières temporaires. Nous évaluons chaque demande au cas par cas, sans jugement.',
    },
    {
      id: '2',
      category: 'Éligibilité',
      question: 'Comment vérifier mon éligibilité ?',
      answer: 'Vous pouvez vérifier votre éligibilité en remplissant notre formulaire en ligne. Il faut compter environ 5 minutes pour répondre aux questions sur votre situation.',
    },
    {
      id: '3',
      category: 'Commandes',
      question: 'Comment commander un kit ?',
      answer: 'Après avoir vérifié votre éligibilité, vous pouvez parcourir notre catalogue de kits et faire votre demande directement en ligne. Aucune avance de frais n\'est demandée.',
    },
    {
      id: '4',
      category: 'Commandes',
      question: 'Puis-je choisir le contenu de mon kit ?',
      answer: 'Nos kits sont pré-constitués par nos équipes selon les besoins identifiés. Cependant, si vous avez des besoins spécifiques, vous pouvez les mentionner lors de votre demande.',
    },
    {
      id: '5',
      category: 'Livraison',
      question: 'Combien de temps faut-il pour recevoir mon kit ?',
      answer: 'Nous nous engageons à livrer votre kit sous 24 à 48 heures après validation de votre demande. La livraison est entièrement gratuite.',
    },
    {
      id: '6',
      category: 'Livraison',
      question: 'Comment se passe la livraison ?',
      answer: 'La livraison se fait à votre domicile par un transporteur partenaire. Vous recevrez un SMS avec un créneau de livraison. Aucune signature n\'est requise pour préserver votre confidentialité.',
    },
    {
      id: '7',
      category: 'Compte',
      question: 'Dois-je créer un compte pour utiliser vos services ?',
      answer: 'Créer un compte n\'est pas obligatoire pour faire une première demande, mais cela vous permettra de suivre vos commandes et de renouveler plus facilement vos demandes.',
    },
    {
      id: '8',
      category: 'Général',
      question: 'Vos services sont-ils vraiment gratuits ?',
      answer: 'Oui, tous nos services sont entièrement gratuits pour les personnes éligibles, y compris la livraison. Nous sommes financés par des partenaires privés et publics.',
    },
    {
      id: '9',
      category: 'Général',
      question: 'Mes données personnelles sont-elles protégées ?',
      answer: 'Absolument. Nous respectons strictement la confidentialité de vos données personnelles. Elles ne sont partagées avec aucun tiers et sont uniquement utilisées pour traiter vos demandes.',
    },
  ];

  const categories = ['all', 'Éligibilité', 'Commandes', 'Livraison', 'Compte', 'Général'];

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Foire aux questions</h1>
        <p className="text-xl text-gray-400">
          Trouvez rapidement les réponses à vos questions
        </p>
      </div>

      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Rechercher une question..."
            className="input w-full pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-dark-800 text-gray-400 hover:bg-dark-700'
              }`}
            >
              {category === 'all' ? 'Toutes' : category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredFAQs.length === 0 ? (
          <Card>
            <div className="text-center py-8 text-gray-400">
              <p>Aucune question trouvée pour votre recherche.</p>
            </div>
          </Card>
        ) : (
          filteredFAQs.map(faq => {
            const isOpen = openItems.includes(faq.id);
            return (
              <Card key={faq.id} className="cursor-pointer" onClick={() => toggleItem(faq.id)}>
                <div className="flex justify-between items-center">
                  <div className="flex-1 pr-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-xs px-2 py-1 bg-primary-600 text-white rounded">
                        {faq.category}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold">{faq.question}</h3>
                  </div>
                  <div className="flex-shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-primary-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </div>
                
                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-white/10">
                    <p className="text-gray-300 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </Card>
            );
          })
        )}
      </div>

      <div className="mt-12 text-center">
        <Card>
          <h3 className="text-xl font-semibold mb-4">Vous ne trouvez pas votre réponse ?</h3>
          <p className="text-gray-400 mb-6">
            Notre équipe est là pour vous aider. N\'hésitez pas à nous contacter directement.
          </p>
          <button
            onClick={() => window.location.href = '/contact'}
            className="btn-primary"
          >
            Nous contacter
          </button>
        </Card>
      </div>
    </div>
  );
}