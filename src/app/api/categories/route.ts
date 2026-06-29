import { NextRequest, NextResponse } from 'next/server';

// Mock categories
const mockCategories = [
  {
    id: 1,
    name: 'Électronique',
    slug: 'electronique',
    description: 'Produits électroniques',
    image_url: null,
    parent_id: null,
    product_count: 1
  },
  {
    id: 2,
    name: 'Mode',
    slug: 'mode',
    description: 'Vêtements et accessoires',
    image_url: null,
    parent_id: null,
    product_count: 2
  },
  {
    id: 3,
    name: 'Maison',
    slug: 'maison',
    description: 'Articles pour la maison',
    image_url: null,
    parent_id: null,
    product_count: 2
  },
  {
    id: 4,
    name: 'Sports',
    slug: 'sports',
    description: 'Equipements sportifs',
    image_url: null,
    parent_id: null,
    product_count: 1
  }
];

export async function GET() {
  try {
    return NextResponse.json({ categories: mockCategories });
  } catch (error) {
    console.error('Get categories error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const newId = mockCategories.length + 1;
    const newCategory = {
      id: newId,
      ...body,
      product_count: 0
    };
    mockCategories.push(newCategory);
    return NextResponse.json(
      { id: newId },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create category error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
