import { NextRequest, NextResponse } from 'next/server';

// Mock users storage (in-memory for demo)
let mockUsers = [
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

// Simple token generation for demo
const generateToken = (id: number, email: string, role: string) => {
  return `mock-token-${id}-${email}-${role}`;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, password, first_name, last_name, phone } = body;

    // Validation
    if (!email || !password || !first_name || !last_name) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Check if user already exists
    const existingUser = mockUsers.find(u => u.email === email);
    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 }
      );
    }

    // Create new user
    const newUserId = mockUsers.length + 1;
    const newUser = {
      id: newUserId,
      email,
      password,
      first_name,
      last_name,
      role: 'user',
      phone: phone || null,
      created_at: new Date().toISOString().split('T')[0]
    };

    mockUsers.push(newUser);

    // Generate token
    const token = generateToken(newUserId, email, 'user');

    // Remove password from response
    const { password: _, ...userWithoutPassword } = newUser;

    return NextResponse.json(
      {
        user: userWithoutPassword,
        token
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
