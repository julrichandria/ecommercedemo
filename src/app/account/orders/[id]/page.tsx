'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ShoppingBag,
  MapPin,
  Package,
  Clock,
  Truck,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface OrderItem {
  product_id: number;
  name: string;
  price: number;
  quantity: number;
}

interface Order {
  id: number;
  order_number: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  subtotal: number;
  tax: number;
  shipping: number;
  created_at: string;
  shipping_address: {
    address_line1: string;
    address_line2: string;
    city: string;
    postal_code: string;
    country: string;
  };
  items: OrderItem[];
}

export default function UserOrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    loadOrder();
  }, [params.id]);

  const checkAuth = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
  };

  const loadOrder = () => {
    // Mock order data since it's a demo
    const mockOrder: Order = {
      id: Number(params.id),
      order_number: `ORD-${String(params.id).padStart(5, '0')}`,
      status: 'processing',
      total: 129.99,
      subtotal: 99.99,
      tax: 20.00,
      shipping: 10.00,
      created_at: '2024-01-15T10:30:00Z',
      shipping_address: {
        address_line1: '12 Rue de la Paix',
        address_line2: 'Appartement 4B',
        city: 'Paris',
        postal_code: '75008',
        country: 'France'
      },
      items: [
        {
          product_id: 1,
          name: 'T-shirt Premium',
          price: 29.99,
          quantity: 2
        },
        {
          product_id: 2,
          name: 'Casquette Sport',
          price: 19.99,
          quantity: 1
        },
        {
          product_id: 3,
          name: 'Chaussures Running',
          price: 49.99,
          quantity: 1
        }
      ]
    };

    setOrder(mockOrder);
    setLoading(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-8 h-8 text-yellow-500" />;
      case 'processing':
        return <Package className="w-8 h-8 text-blue-500" />;
      case 'shipped':
        return <Truck className="w-8 h-8 text-purple-500" />;
      case 'delivered':
        return <CheckCircle className="w-8 h-8 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-8 h-8 text-red-500" />;
      default:
        return <Clock className="w-8 h-8 text-gray-500" />;
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: { [key: string]: string } = {
      pending: 'En attente',
      processing: 'En traitement',
      shipped: 'Expédié',
      delivered: 'Livré',
      cancelled: 'Annulé'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Commande introuvable</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/account" className="p-2 hover:bg-gray-200 rounded-lg transition">
            <ArrowLeft className="w-6 h-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Commande {order.order_number}</h1>
            <p className="text-gray-600">{new Date(order.created_at).toLocaleString('fr-FR')}</p>
          </div>
        </div>

        {/* Status Card */}
        <div className="bg-white rounded-xl shadow-md p-8 mb-8">
          <div className="flex items-center justify-center gap-4">
            {getStatusIcon(order.status)}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">Statut de la commande</h2>
              <span className={`inline-block mt-2 px-6 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                {getStatusLabel(order.status)}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-gray-500" />
                <h2 className="text-xl font-bold text-gray-900">Adresse de livraison</h2>
              </div>
              <div>
                <p className="font-medium text-gray-900">Jean Dupont</p>
                <p className="text-gray-600">{order.shipping_address.address_line1}</p>
                {order.shipping_address.address_line2 && (
                  <p className="text-gray-600">{order.shipping_address.address_line2}</p>
                )}
                <p className="text-gray-600">
                  {order.shipping_address.postal_code} {order.shipping_address.city}
                </p>
                <p className="text-gray-600">{order.shipping_address.country}</p>
              </div>
            </div>

            {/* Order Items */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <ShoppingBag className="w-5 h-5 text-gray-500" />
                <h2 className="text-xl font-bold text-gray-900">Produits</h2>
              </div>
              <div className="space-y-4">
                {order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-0 last:pb-0"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                        <Package className="w-8 h-8 text-gray-400" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-gray-600">Qté: {item.quantity}</p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">
                      {(item.price * item.quantity).toFixed(2)}€
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Summary */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Récapitulatif</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-gray-600">
                  <span>Sous-total</span>
                  <span>{order.subtotal.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>TVA (20%)</span>
                  <span>{order.tax.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Livraison</span>
                  <span>{order.shipping.toFixed(2)}€</span>
                </div>
                <div className="border-t border-gray-200 pt-3 flex justify-between font-bold text-gray-900 text-xl">
                  <span>Total</span>
                  <span>{order.total.toFixed(2)}€</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
