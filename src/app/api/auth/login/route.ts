import { NextRequest, NextResponse } from 'next/server';

// Mock users for demo
const mockUsers = [
  { id: 1,
  email: 'admin@demo.com',
  password: 'admin123',
  first_name: 'Admin',
  last_name: 'Demo',
  role: 'admin',
  phone: '+33 6 12 34 56 78',
  created_at: '2024-01-01'
},
{ id: 2,
  email: 'user@demo.com',
  password: 'user123',
  first_name: 'Jean',
  last_name: 'Dupont',
  role: 'user',
  phone: '+33 6 98 76 54 32',
  created_at: '2024-01-15'
}
];

// Simple password verification for demo
const generateToken = (id: number, email: string, role: string) => {
  return `mock-token-${id}-${email}-${role}`;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password } = body;

    // Validation
    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    // Find user
    const user = mockUsers.find(u => u.email === email);

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Verify password (simple check for demo)
    if (user.password !== password) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Generate token
    const token = generateToken(user.id, user.email, user.role);

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return NextResponse.json(
      {
        user: userWithoutPassword,
        token
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
