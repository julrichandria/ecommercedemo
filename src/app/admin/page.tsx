'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingBag,
  Users,
  TrendingUp,
  Package,
  ArrowRight,
  Zap
} from 'lucide-react';

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
    totalUsers: 0
  });

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchStats();
  }, []);

  const fetchStats = async () => {
    // Mock stats instead of calling API
    setStats({
      totalOrders: 2,
      totalRevenue: 223.93,
      totalProducts: 6,
      totalUsers: 2
    });
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h2>
        <p className="text-gray-600">Bienvenue, {user?.first_name}</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-blue-600" />
            </div>
            <span className="text-green-500 text-sm font-medium">+12%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{stats.totalOrders}</h3>
          <p className="text-gray-600">Commandes</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-green-500 text-sm font-medium">+8%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{Number(stats.totalRevenue).toFixed(2)}€</h3>
          <p className="text-gray-600">Revenus</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-green-500 text-sm font-medium">+5%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{stats.totalProducts}</h3>
          <p className="text-gray-600">Produits</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Users className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-green-500 text-sm font-medium">+15%</span>
          </div>
          <h3 className="text-2xl font-bold text-gray-900">{stats.totalUsers}</h3>
          <p className="text-gray-600">Utilisateurs</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h3 className="text-xl font-bold text-gray-900 mb-4">Actions Rapides</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href="/admin/products/new"
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <span className="font-medium text-gray-900">Ajouter un produit</span>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </Link>
          <Link
            href="/admin/orders"
            className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition"
          >
            <span className="font-medium text-gray-900">Voir les commandes</span>
            <ArrowRight className="w-5 h-5 text-gray-400" />
          </Link>
          <Link
            href="/admin/ai-assistant"
            className="flex items-center justify-between p-4 border border-purple-300 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
          >
            <span className="font-medium text-purple-900">Assistant IA Dropshipping</span>
            <Zap className="w-5 h-5 text-purple-500" />
          </Link>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-900">Commandes Récentes</h3>
          <Link href="/admin/orders" className="text-blue-600 hover:text-blue-700 font-medium">
            Voir tout →
          </Link>
        </div>
        <div className="text-center py-8 text-gray-500">
          <p>Aucune commande récente</p>
        </div>
      </div>
    </div>
  );
}
