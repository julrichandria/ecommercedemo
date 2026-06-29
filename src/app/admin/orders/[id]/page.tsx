'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  ShoppingBag,
  User,
  MapPin,
  CreditCard,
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
  user: {
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
  };
  shipping_address: {
    address_line1: string;
    address_line2: string;
    city: string;
    postal_code: string;
    country: string;
  };
  items: OrderItem[];
}

export default function AdminOrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [statusNotes, setStatusNotes] = useState('');

  useEffect(() => {
    loadOrder();
  }, [params.id]);

  const loadOrder = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/orders/${params.id}`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        const data = await response.json();
        // Add shipping address to mock data since API doesn't have it yet
        setOrder({
          ...data,
          shipping_address: {
            address_line1: '12 Rue de la Paix',
            address_line2: 'Appartement 4B',
            city: 'Paris',
            postal_code: '75008',
            country: 'France'
          }
        });
      }
    } catch (error) {
      console.error('Error loading order:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (newStatus: string) => {
    if (!order) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`/api/admin/orders/${params.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        setOrder({ ...order, status: newStatus as any });
      }
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-6 h-6 text-yellow-500" />;
      case 'processing':
        return <Package className="w-6 h-6 text-blue-500" />;
      case 'shipped':
        return <Truck className="w-6 h-6 text-purple-500" />;
      case 'delivered':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'cancelled':
        return <XCircle className="w-6 h-6 text-red-500" />;
      default:
        return <Clock className="w-6 h-6 text-gray-500" />;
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
      <div className="p-8 flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-8 flex items-center justify-center">
        <div className="text-xl">Commande introuvable</div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/admin/orders" className="p-2 hover:bg-gray-200 rounded-lg transition">
              <ArrowLeft className="w-6 h-6" />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Commande {order.order_number}</h1>
              <p className="text-gray-600">{new Date(order.created_at).toLocaleString('fr-FR')}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {getStatusIcon(order.status)}
            <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
              {getStatusLabel(order.status)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer Info */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <User className="w-5 h-5 text-gray-500" />
                <h2 className="text-xl font-bold text-gray-900">Client</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="font-medium text-gray-900">
                    {order.user.first_name} {order.user.last_name}
                  </p>
                  <p className="text-gray-600">{order.user.email}</p>
                  <p className="text-gray-600">{order.user.phone}</p>
                </div>
              </div>
            </div>

            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-5 h-5 text-gray-500" />
                <h2 className="text-xl font-bold text-gray-900">Adresse de livraison</h2>
              </div>
              <div>
                <p className="font-medium text-gray-900">
                  {order.user.first_name} {order.user.last_name}
                </p>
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
            <div className="bg-white rounded-lg shadow-md p-6">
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

          {/* Right Column - Summary & Actions */}
          <div className="space-y-6">
            {/* Order Summary */}
            <div className="bg-white rounded-lg shadow-md p-6">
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

            {/* Status Actions */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Modifier le statut</h2>
              <div className="space-y-3">
                <button
                  onClick={() => updateOrderStatus('pending')}
                  disabled={order.status === 'pending'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition ${
                    order.status === 'pending'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200'
                  }`}
                >
                  <Clock className="w-5 h-5" />
                  Marquer en attente
                </button>
                <button
                  onClick={() => updateOrderStatus('processing')}
                  disabled={order.status === 'processing'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition ${
                    order.status === 'processing'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-blue-100 text-blue-800 hover:bg-blue-200'
                  }`}
                >
                  <Package className="w-5 h-5" />
                  Marquer en traitement
                </button>
                <button
                  onClick={() => updateOrderStatus('shipped')}
                  disabled={order.status === 'shipped'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition ${
                    order.status === 'shipped'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-purple-100 text-purple-800 hover:bg-purple-200'
                  }`}
                >
                  <Truck className="w-5 h-5" />
                  Marquer expédié
                </button>
                <button
                  onClick={() => updateOrderStatus('delivered')}
                  disabled={order.status === 'delivered'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition ${
                    order.status === 'delivered'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-green-100 text-green-800 hover:bg-green-200'
                  }`}
                >
                  <CheckCircle className="w-5 h-5" />
                  Marquer livré
                </button>
                <button
                  onClick={() => updateOrderStatus('cancelled')}
                  disabled={order.status === 'cancelled'}
                  className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition ${
                    order.status === 'cancelled'
                      ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                      : 'bg-red-100 text-red-800 hover:bg-red-200'
                  }`}
                >
                  <XCircle className="w-5 h-5" />
                  Annuler la commande
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
