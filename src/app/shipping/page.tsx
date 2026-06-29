import { Truck, Clock, Globe, Package } from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">Livraison</h1>

        {/* Free Shipping Banner */}
        <section className="bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-xl p-8 mb-12 text-center">
          <Truck className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Livraison gratuite dès 50€!</h2>
          <p className="text-lg text-green-100">Pour tous les commandes de 50€ ou plus, la livraison est offerte.</p>
        </section>

        {/* Shipping Options */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Nos options de livraison</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Standard</h3>
              <p className="text-gray-500 text-center mb-4">3-5 jours ouvrés</p>
              <p className="text-2xl font-bold text-gray-900 text-center mb-4">4,99€</p>
              <p className="text-gray-600 text-sm">
                Livraison en point relais ou à domicile.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8 border-2 border-blue-600">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Express</h3>
              <p className="text-gray-500 text-center mb-4">1-2 jours ouvrés</p>
              <p className="text-2xl font-bold text-gray-900 text-center mb-4">9,99€</p>
              <p className="text-gray-600 text-sm">
                Livraison rapide à domicile.
              </p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2 text-center">Retrait en magasin</h3>
              <p className="text-gray-500 text-center mb-4">24-48h</p>
              <p className="text-2xl font-bold text-gray-900 text-center mb-4">Gratuit</p>
              <p className="text-gray-600 text-sm">
                Retirez votre commande dans nos boutiques partenaires.
              </p>
            </div>
          </div>
        </section>

        {/* Shipping Destinations */}
        <section className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Globe className="w-6 h-6" />
            Zones de livraison
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">France Métropolitaine</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Livraison standard: 3-5 jours</li>
                <li>• Livraison express: 1-2 jours</li>
                <li>• Retrait en magasin: 24-48h</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Europe</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Belgique, Luxembourg, Suisse: 5-7 jours</li>
                <li>• Allemagne, Espagne, Italie: 7-10 jours</li>
                <li>• Autres pays: 10-15 jours</li>
              </ul>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions fréquentes</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Comment suivre ma commande ?</h3>
              <p className="text-gray-600">
                Une fois votre commande expédiée, vous recevrez un email avec un lien de suivi pour suivre votre colis en temps réel.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Que faire si je ne suis pas à la livraison ?</h3>
              <p className="text-gray-600">
                Si personne n'est présent, le livreur laissera un avis de passage et vous pourrez récupérer votre colis dans un point relais ou reprogrammer la livraison.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Mon colis est endommagé, que faire ?</h3>
              <p className="text-gray-600">
                Vérifiez votre colis à la réception. Si celui-ci est endommagé, refusez-le ou contactez notre service client dans les 48 heures.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
