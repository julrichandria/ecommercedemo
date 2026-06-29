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
let mockOrders = [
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

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orderId = parseInt(params.id);
    const order = mockOrders.find(o => o.id === orderId);

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    return NextResponse.json(order);
  } catch (error) {
    console.error('Get order error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { status } = await request.json();
    const orderId = parseInt(params.id);
    const index = mockOrders.findIndex(o => o.id === orderId);

    if (index !== -1) {
      mockOrders[index].status = status;
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Update order error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
