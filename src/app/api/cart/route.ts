import { NextRequest, NextResponse } from 'next/server';

// Mock users
const mockUsers = [
  { id: 1, email: 'admin@demo.com', first_name: 'Admin', last_name: 'Demo', role: 'admin', phone: '+33 6 12 34 56 78', created_at: '2024-01-01' },
  { id: 2, email: 'user@demo.com', first_name: 'Jean', last_name: 'Dupont', role: 'user', phone: '+33 6 98 76 54 32', created_at: '2024-01-15' }
];

// Mock products
const mockProducts = [
  { id: 1, name: 'T-shirt Premium', slug: 't-shirt-premium', price: 29.99, image_url: null, stock: 150 },
  { id: 2, name: 'Casquette Sport', slug: 'casquette-sport', price: 19.99, image_url: null, stock: 75 },
  { id: 3, name: 'Chaussures Running', slug: 'chaussures-running', price: 89.99, image_url: null, stock: 40 },
  { id: 4, name: 'Montre Connectée', slug: 'montre-connectee', price: 149.99, image_url: null, stock: 25 },
  { id: 5, name: 'Sac à Dos', slug: 'sac-a-dos', price: 49.99, image_url: null, stock: 60 },
  { id: 6, name: 'Bouteille Thermos', slug: 'bouteille-thermos', price: 24.99, image_url: null, stock: 200 }
];

// In-memory cart storage
let mockCarts: { [userId: number]: any[] } = {
  2: [ // User Jean's cart
    { id: 1, user_id: 2, product_id: 1, quantity: 1 },
    { id: 2, user_id: 2, product_id: 2, quantity: 1 }
  ]
};

const extractTokenFromHeader = (header: string | null) => {
  if (!header) return null;
  return header.replace('Bearer ', '');
};

const verifyToken = (token: string) => {
  if (token.includes('mock-token')) {
    const parts = token.split('-');
    const userId = parseInt(parts[2]);
    const user = mockUsers.find(u => u.id === userId);
    if (user) {
      return { userId: user.id, email: user.email, role: user.role };
    }
  }
  return null;
};

export async function GET(request: NextRequest) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const cartItems = mockCarts[payload.userId] || [];
    const cartWithProducts = cartItems.map(item => {
      const product = mockProducts.find(p => p.id === item.product_id);
      return {
        ...item,
        name: product?.name,
        slug: product?.slug,
        price: product?.price,
        image_url: product?.image_url,
        stock: product?.stock
      };
    });

    return NextResponse.json({ cart: cartWithProducts });
  } catch (error) {
    console.error('Get cart error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json();
    const { product_id, quantity } = body;
    const product = mockProducts.find(p => p.id === product_id);

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (product.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
    }

    const cart = mockCarts[payload.userId] || [];
    const existingItemIndex = cart.findIndex(item => item.product_id === product_id);

    if (existingItemIndex !== -1) {
      const newQuantity = cart[existingItemIndex].quantity + quantity;
      if (newQuantity > product.stock) {
        return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
      }
      cart[existingItemIndex].quantity = newQuantity;
    } else {
      cart.push({
        id: Date.now(),
        user_id: payload.userId,
        product_id,
        quantity
      });
    }

    mockCarts[payload.userId] = cart;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Add to cart error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const body = await request.json();
    const { product_id, quantity } = body;

    if (quantity < 1) {
      return NextResponse.json({ error: 'Quantity must be at least 1' }, { status: 400 });
    }

    const product = mockProducts.find(p => p.id === product_id);
    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (product.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
    }

    const cart = mockCarts[payload.userId] || [];
    const existingItemIndex = cart.findIndex(item => item.product_id === product_id);

    if (existingItemIndex !== -1) {
      cart[existingItemIndex].quantity = quantity;
      mockCarts[payload.userId] = cart;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update cart error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('product_id');

    let cart = mockCarts[payload.userId] || [];

    if (productId) {
      cart = cart.filter(item => item.product_id !== parseInt(productId));
    } else {
      cart = []; // Clear entire cart
    }

    mockCarts[payload.userId] = cart;

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete from cart error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
