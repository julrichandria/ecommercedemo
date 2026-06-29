import { NextRequest, NextResponse } from 'next/server';

// Mock users (reused from auth)
const mockUsers = [
  { id: 1, email: 'admin@demo.com', first_name: 'Admin', last_name: 'Demo', role: 'admin', phone: '+33 6 12 34 56 78', created_at: '2024-01-01' },
  { id: 2, email: 'user@demo.com', first_name: 'Jean', last_name: 'Dupont', role: 'user', phone: '+33 6 98 76 54 32', created_at: '2024-01-15' }
];

// Mock products for order items
const mockProducts = [
  { id: 1, name: 'T-shirt Premium', slug: 't-shirt-premium', price: 29.99, image_url: null },
  { id: 2, name: 'Casquette Sport', slug: 'casquette-sport', price: 19.99, image_url: null },
  { id: 3, name: 'Chaussures Running', slug: 'chaussures-running', price: 89.99, image_url: null }
];

// Mock orders
const mockOrders = [
  {
    id: 1,
    order_number: 'ORD-2024001',
    user_id: 2,
    status: 'delivered',
    subtotal: 79.97,
    tax: 15.99,
    shipping: 9.99,
    total: 105.95,
    notes: null,
    created_at: '2024-01-20',
    user: { id: 2, email: 'user@demo.com', first_name: 'Jean', last_name: 'Dupont' },
    items: [
      { product_id: 1, quantity: 2, price: 29.99, total: 59.98, name: 'T-shirt Premium', slug: 't-shirt-premium', image_url: null },
      { product_id: 2, quantity: 1, price: 19.99, total: 19.99, name: 'Casquette Sport', slug: 'casquette-sport', image_url: null }
    ]
  },
  {
    id: 2,
    order_number: 'ORD-2024002',
    user_id: 2,
    status: 'shipped',
    subtotal: 89.99,
    tax: 18.00,
    shipping: 9.99,
    total: 117.98,
    notes: 'Livraison express',
    created_at: '2024-01-25',
    user: { id: 2, email: 'user@demo.com', first_name: 'Jean', last_name: 'Dupont' },
    items: [
      { product_id: 3, quantity: 1, price: 89.99, total: 89.99, name: 'Chaussures Running', slug: 'chaussures-running', image_url: null }
    ]
  }
];

// Helper functions for simple token handling
const extractTokenFromHeader = (header: string | null) => {
  if (!header) return null;
  return header.replace('Bearer ', '');
};

const verifyToken = (token: string) => {
  // Very simple verification for demo purposes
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

    let orders = [...mockOrders];
    
    // Filter orders if user is not admin
    if (payload.role !== 'admin') {
      orders = orders.filter(o => o.user_id === payload.userId);
    }

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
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
    const { items } = body;

    if (!items || items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Calculate order total
    let subtotal = 0;
    const orderItems: any[] = [];

    for (const item of items) {
      const product = mockProducts.find(p => p.id === item.product_id);
      if (product) {
        const itemTotal = product.price * item.quantity;
        subtotal += itemTotal;
        orderItems.push({
          ...item,
          price: product.price,
          total: itemTotal,
          name: product.name,
          slug: product.slug,
          image_url: product.image_url
        });
      }
    }

    const tax = subtotal * 0.2;
    const shipping = 9.99;
    const total = subtotal + tax + shipping;

    const newId = mockOrders.length + 1;
    const orderNumber = `ORD-2024${String(newId).padStart(3, '0')}`;
    
    const newOrder = {
      id: newId,
      order_number: orderNumber,
      user_id: payload.userId,
      status: 'pending',
      subtotal,
      tax,
      shipping,
      total,
      notes: body.notes || null,
      created_at: new Date().toISOString().split('T')[0],
      user: mockUsers.find(u => u.id === payload.userId),
      items: orderItems
    };

    mockOrders.push(newOrder);

    return NextResponse.json({ order: newOrder }, { status: 201 });
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
