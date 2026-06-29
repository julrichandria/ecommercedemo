import { NextRequest, NextResponse } from 'next/server';

// Mock users
const mockUsers = [
  { id: 1, email: 'admin@demo.com', first_name: 'Admin', last_name: 'Demo', role: 'admin', phone: '+33 6 12 34 56 78', created_at: '2024-01-01' },
  { id: 2, email: 'user@demo.com', first_name: 'Jean', last_name: 'Dupont', role: 'user', phone: '+33 6 98 76 54 32', created_at: '2024-01-15' }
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

export async function GET(request: NextRequest) {
  try {
    const token = extractTokenFromHeader(request.headers.get('authorization'));
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const payload = verifyToken(token);
    if (!payload || payload.role !== 'admin') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const usersWithOrderCount = mockUsers.map(user => ({
      ...user,
      orders_count: user.id === 2 ? 2 : 0
    }));

    return NextResponse.json({ users: usersWithOrderCount });
  } catch (error) {
    console.error('Get users error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
