'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle, ShoppingBag, Home, Package } from 'lucide-react';

export default function OrderSuccessPage() {
  const router = useRouter();

  useEffect(() => {
    // Check if user came from checkout
    const fromCheckout = sessionStorage.getItem('fromCheckout');
    if (!fromCheckout) {
      router.push('/');
    }
    sessionStorage.removeItem('fromCheckout');
  }, [router]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Commande confirmée!</h1>
          <p className="text-gray-600 mb-8">
            Merci pour votre achat. Vous recevrez un email de confirmation avec les détails de votre commande.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex items-center justify-center gap-3 p-4 bg-gray-50 rounded-lg">
              <Package className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700">Votre commande est en préparation</span>
            </div>
            <div className="flex items-center justify-center gap-3 p-4 bg-gray-50 rounded-lg">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
              <span className="text-gray-700">Livraison estimée: 3-5 jours ouvrés</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href="/"
              className="block w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
            >
              <Home className="w-5 h-5" />
              Retour à l'accueil
            </Link>
            <Link
              href="/products"
              className="block w-full flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition"
            >
              <ShoppingBag className="w-5 h-5" />
              Continuer mes achats
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
