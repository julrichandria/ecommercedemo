import { Users, Trophy, Heart, Truck } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">À propos de ShopDemo</h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Votre destination shopping de confiance depuis 2020. Nous vous offrons une expérience d'achat exceptionnelle avec des produits de qualité et un service client dévoué.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Notre histoire</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Tout a commencé en 2020 avec une simple idée : rendre le shopping en ligne accessible, sécurisé et agréable pour tous.
                </p>
                <p>
                  Depuis, nous avons grandi pour devenir l'une des boutiques en ligne les plus populaires, avec des milliers de clients satisfaits à travers l'Europe.
                </p>
                <p>
                  Notre engagement ? Offrir des produits de qualité à des prix compétitifs, avec un service client toujours disponible pour vous aider.
                </p>
              </div>
            </div>
            <div className="aspect-video bg-gray-200 rounded-lg flex items-center justify-center">
              <Users className="w-24 h-24 text-gray-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Nos valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Qualité premium</h3>
              <p className="text-gray-600">
                Nous sélectionnons chaque produit avec soin pour garantir la meilleure qualité possible.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Client d'abord</h3>
              <p className="text-gray-600">
                Votre satisfaction est notre priorité. Notre équipe est là pour vous aider 7j/7.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">Livraison rapide</h3>
              <p className="text-gray-600">
                Nous livrons rapidement, gratuitement dès 50€ d'achat, partout en Europe.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">100K+</div>
              <div className="text-gray-400">Clients satisfaits</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">5000+</div>
              <div className="text-gray-400">Produits disponibles</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.8/5</div>
              <div className="text-gray-400">Note moyenne</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-gray-400">Support client</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
