import { RotateCcw, Package, CreditCard, Calendar, CheckCircle } from 'lucide-react';

export default function ReturnsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 text-center mb-12">Retours et remboursements</h1>

        {/* Policy Banner */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-8 mb-12 text-center">
          <RotateCcw className="w-16 h-16 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-2">Retours gratuits sous 30 jours!</h2>
          <p className="text-lg text-blue-100">
            Vous n'êtes pas satisfait ? Retournez votre produit dans les 30 jours pour un remboursement complet.
          </p>
        </section>

        {/* How to Return */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Comment retourner un produit ?</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Demande de retour</h3>
              <p className="text-gray-600">
                Faites une demande de retour depuis votre compte ou en contactant notre service client.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">2</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Préparez votre colis</h3>
              <p className="text-gray-600">
                Emballez votre produit dans son emballage d'origine avec tous les accessoires.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">3</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Expédiez-le</h3>
              <p className="text-gray-600">
                Utilisez le label de retour gratuit que nous vous envoyons par email.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-orange-600">4</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Remboursement</h3>
              <p className="text-gray-600">
                Dès réception de votre retour, nous vous remboursons dans les 48h.
              </p>
            </div>
          </div>
        </section>

        {/* Return Conditions */}
        <section className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Conditions de retour</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                Produit accepté pour retour
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Produit dans son emballage d'origine</li>
                <li>• Non utilisé, non lavé, non endommagé</li>
                <li>• Tous les accessoires inclus</li>
                <li>• Retour dans les 30 jours</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <Package className="w-5 h-5 text-red-600" />
                Produit non retournable
              </h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Produits personnalisés</li>
                <li>• Produits hygiéniques déballés</li>
                <li>• Produits en solde final</li>
                <li>• Téléchargements numériques</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Refund Methods */}
        <section className="bg-white rounded-xl shadow-md p-8 mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <CreditCard className="w-6 h-6" />
            Méthodes de remboursement
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <CreditCard className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Carte bancaire</h3>
              <p className="text-gray-600">
                Remboursement sur la carte utilisée pour la commande. Délai: 3-5 jours ouvrés.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Avoir</h3>
              <p className="text-gray-600">
                Remboursement sous forme d'avoir valable 12 mois sur notre site.
              </p>
            </div>
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <RotateCcw className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Échange</h3>
              <p className="text-gray-600">
                Échangez votre produit contre une autre taille ou couleur, sans frais supplémentaires.
              </p>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="bg-white rounded-xl shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Délai de traitement
          </h2>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
            <div className="space-y-8">
              <div className="relative pl-12">
                <div className="absolute left-0 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Demande de retour</h3>
                <p className="text-gray-600">Vous envoyez votre demande de retour.</p>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-0 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Réception du colis</h3>
                <p className="text-gray-600">Nous recevons et vérifions votre retour.</p>
              </div>
              <div className="relative pl-12">
                <div className="absolute left-0 w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Remboursement</h3>
                <p className="text-gray-600">Nous effectuons le remboursement dans les 48 heures.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
