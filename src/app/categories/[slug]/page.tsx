'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ShoppingCart, Star, Filter, Search, ArrowLeft, Grid } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  compare_at_price?: number;
  image_url?: string;
  stock: number;
}

interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
}

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState<Category | null>(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<any[]>([]);
  const [addedToCart, setAddedToCart] = useState<number | null>(null);

  useEffect(() => {
    if (params.slug) {
      fetchCategoryProducts(params.slug as string);
    }
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(savedCart);
  }, [params.slug]);

  const fetchCategoryProducts = async (slug: string) => {
    try {
      const response = await fetch(`/api/products?category=${slug}`);
      const data = await response.json();
      setProducts(data.products || []);
      
      // Get category info
      const catResponse = await fetch('/api/categories');
      const catData = await catResponse.json();
      const foundCategory = catData.categories?.find((c: Category) => c.slug === slug);
      setCategory(foundCategory || null);
    } catch (error) {
      console.error('Error fetching category products:', error);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product: Product) => {
    const updatedCart = [...cart];
    const existingItem = updatedCart.find((item) => item.product_id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      updatedCart.push({
        product_id: product.id,
        quantity: 1,
        name: product.name,
        price: product.price,
        image_url: product.image_url
      });
    }

    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    window.dispatchEvent(new Event('cart-updated'));
    
    // Animation feedback
    setAddedToCart(product.id);
    setTimeout(() => setAddedToCart(null), 1000);
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/categories" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour aux catégories
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            {category?.name || 'Catégorie'}
          </h1>
          {category?.description && (
            <p className="text-gray-600">{category.description}</p>
          )}
          <p className="text-gray-500 mt-2">{products.length} produits</p>
        </div>

        {/* Search */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Rechercher dans cette catégorie..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <Link href={`/products/${product.slug}`}>
                  <div className="aspect-square bg-gray-200 flex items-center justify-center relative">
                    {product.image_url ? (
                      <img
                        src={product.image_url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Grid className="w-12 h-12 text-gray-400" />
                    )}
                    {product.compare_at_price && product.compare_at_price > product.price && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        PROMO
                      </span>
                    )}
                  </div>
                </Link>
                <div className="p-4">
                  <Link href={`/products/${product.slug}`}>
                    <h3 className="font-semibold text-gray-900 mb-2 hover:text-blue-600 transition">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                    ))}
                    <span className="text-gray-500 text-sm ml-2">(4.5)</span>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="text-xl font-bold text-gray-900">
                        {Number(product.price).toFixed(2)}€
                      </span>
                      {product.compare_at_price && (
                        <span className="text-sm text-gray-500 line-through ml-2">
                          {Number(product.compare_at_price).toFixed(2)}€
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    disabled={product.stock === 0}
                    className={`w-full flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:bg-gray-300 disabled:cursor-not-allowed ${
                      addedToCart === product.id ? 'bg-green-600 hover:bg-green-700' : ''
                    }`}
                  >
                    <ShoppingCart className={`w-4 h-4 ${addedToCart === product.id ? 'animate-bounce' : ''}`} />
                    {addedToCart === product.id ? 'Ajouté!' : (product.stock === 0 ? 'Rupture' : 'Ajouter')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Grid className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500">
              {searchTerm ? 'Aucun produit ne correspond à votre recherche' : 'Aucun produit dans cette catégorie'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
