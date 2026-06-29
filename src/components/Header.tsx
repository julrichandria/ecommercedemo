'use client';

import Link from 'next/link';
import { ShoppingCart, User, Search, Menu } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuthenticated(!!token);
    updateCartCount();
  }, []);

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.reduce((sum: number, item: any) => sum + item.quantity, 0));
  };

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold text-gray-900">
            ShopDemo
          </Link>

          {/* Navigation Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-gray-900 transition">
              Accueil
            </Link>
            <Link href="/products" className="text-gray-700 hover:text-gray-900 transition">
              Produits
            </Link>
            <Link href="/categories" className="text-gray-700 hover:text-gray-900 transition">
              Catégories
            </Link>
            <Link href="/support" className="text-gray-700 hover:text-gray-900 transition">
              Support
            </Link>
            {isAuthenticated && (
              <Link href="/admin" className="text-gray-700 hover:text-gray-900 transition">
                Admin
              </Link>
            )}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-700 hover:text-gray-900 transition">
              <Search className="w-5 h-5" />
            </button>

            {isAuthenticated ? (
              <Link href="/account" className="p-2 text-gray-700 hover:text-gray-900 transition">
                <User className="w-5 h-5" />
              </Link>
            ) : (
              <Link href="/auth/login" className="p-2 text-gray-700 hover:text-gray-900 transition">
                <User className="w-5 h-5" />
              </Link>
            )}

            <Link href="/cart" className="p-2 text-gray-700 hover:text-gray-900 transition relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-gray-900 transition"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t border-gray-200">
            <Link href="/" className="block py-2 text-gray-700 hover:text-gray-900">
              Accueil
            </Link>
            <Link href="/products" className="block py-2 text-gray-700 hover:text-gray-900">
              Produits
            </Link>
            <Link href="/categories" className="block py-2 text-gray-700 hover:text-gray-900">
              Catégories
            </Link>
            <Link href="/support" className="block py-2 text-gray-700 hover:text-gray-900">
              Support
            </Link>
            {isAuthenticated && (
              <Link href="/admin" className="block py-2 text-gray-700 hover:text-gray-900">
                Admin
              </Link>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
