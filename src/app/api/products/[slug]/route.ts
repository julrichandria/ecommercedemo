import { NextRequest, NextResponse } from 'next/server';

// Reuse the mock products array
const mockProducts = [
  {
    id: 1,
    name: 'T-shirt Premium',
    slug: 't-shirt-premium',
    description: 'Un t-shirt de qualité premium, 100% coton',
    price: 29.99,
    compare_at_price: 39.99,
    sku: 'TSHIRT001',
    stock: 150,
    category_id: 1,
    category_name: 'Mode',
    category_slug: 'mode',
    image_url: null,
    images: null,
    is_active: true,
    is_featured: true,
    created_at: '2024-01-01',
    meta_title: 'T-shirt Premium',
    meta_description: null
  },
  {
    id: 2,
    name: 'Casquette Sport',
    slug: 'casquette-sport',
    description: 'Casquette de sport légère et confortable',
    price: 19.99,
    compare_at_price: null,
    sku: 'CAP001',
    stock: 75,
    category_id: 1,
    category_name: 'Mode',
    category_slug: 'mode',
    image_url: null,
    images: null,
    is_active: true,
    is_featured: true,
    created_at: '2024-01-05',
    meta_title: 'Casquette Sport',
    meta_description: null
  },
  {
    id: 3,
    name: 'Chaussures Running',
    slug: 'chaussures-running',
    description: 'Chaussures de running pour vos entraînements',
    price: 89.99,
    compare_at_price: 119.99,
    sku: 'SHOES001',
    stock: 40,
    category_id: 4,
    category_name: 'Sports',
    category_slug: 'sports',
    image_url: null,
    images: null,
    is_active: true,
    is_featured: true,
    created_at: '2024-01-10',
    meta_title: 'Chaussures Running',
    meta_description: null
  },
  {
    id: 4,
    name: 'Montre Connectée',
    slug: 'montre-connectee',
    description: 'Montre connectée avec suivi d\'activité',
    price: 149.99,
    compare_at_price: null,
    sku: 'WATCH001',
    stock: 25,
    category_id: 2,
    category_name: 'Électronique',
    category_slug: 'electronique',
    image_url: null,
    images: null,
    is_active: true,
    is_featured: false,
    created_at: '2024-01-15',
    meta_title: 'Montre Connectée',
    meta_description: null
  },
  {
    id: 5,
    name: 'Sac à Dos',
    slug: 'sac-a-dos',
    description: 'Sac à dos spacieux pour vos voyages',
    price: 49.99,
    compare_at_price: 69.99,
    sku: 'BAG001',
    stock: 60,
    category_id: 3,
    category_name: 'Maison',
    category_slug: 'maison',
    image_url: null,
    images: null,
    is_active: true,
    is_featured: false,
    created_at: '2024-01-20',
    meta_title: 'Sac à Dos',
    meta_description: null
  },
  {
    id: 6,
    name: 'Bouteille Thermos',
    slug: 'bouteille-thermos',
    description: 'Bouteille isotherme pour garder vos boissons chaudes/froides',
    price: 24.99,
    compare_at_price: null,
    sku: 'BOTTLE001',
    stock: 200,
    category_id: 3,
    category_name: 'Maison',
    category_slug: 'maison',
    image_url: null,
    images: null,
    is_active: true,
    is_featured: false,
    created_at: '2024-01-25',
    meta_title: 'Bouteille Thermos',
    meta_description: null
  }
];

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;

    const product = mockProducts.find(p => p.slug === slug && p.is_active === true);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ product });
  } catch (error) {
    console.error('Get product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    const body = await request.json();
    const index = mockProducts.findIndex(p => p.slug === slug);
    
    if (index !== -1) {
      mockProducts[index] = {
        ...mockProducts[index],
        ...body
      };
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const { slug } = params;
    const index = mockProducts.findIndex(p => p.slug === slug);
    
    if (index !== -1) {
      mockProducts[index].is_active = false;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete product error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
