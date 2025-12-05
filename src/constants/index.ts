import type { Branch, Product } from '../types';

// AFOS Branches
export const BRANCHES: Branch[] = [
  { id: 'kanombe', name: 'AFOS Kanombe', type: 'Air Force Base', icon: 'flight' },
  { id: 'kami', name: 'AFOS Kami', type: 'Infantry Camp', icon: 'military_tech' },
  { id: 'ike', name: 'AFOS Ike', type: 'HQ Cantonment', icon: 'apartment' },
  { id: 'bmtc', name: 'AFOS BMTC', type: 'Training Center', icon: 'school' },
  { id: 'gabiro', name: 'AFOS Gabiro', type: 'Combat School', icon: 'terrain' },
  { id: 'police', name: 'AFOS Kacyiru', type: 'Police HQ', icon: 'local_police' },
];

// Product Categories
export const CATEGORIES = [
  'All',
  'Dairy',
  'Bakery',
  'Pantry',
  'Grains',
  'Beverages',
  'Fresh Produce',
  'Personal Care',
  'Household',
];

// Category Icons mapping
export const CATEGORY_ICONS: Record<string, string> = {
  Dairy: '🥛',
  Bakery: '🍞',
  Grains: '🍚',
  Beverages: '🥤',
  'Fresh Produce': '🥔',
  'Personal Care': '🧼',
  Household: '🧺',
  Pantry: '📦',
};

// Base products template
const BASE_PRODUCTS: Product[] = [
  { id: '101', name: 'Inyange Milk 500ml', price: 850, quantity: 1, category: 'Dairy' },
  { id: '102', name: 'Soft Bread', price: 600, quantity: 1, category: 'Bakery' },
  { id: '103', name: 'Sugar 1kg', price: 1500, quantity: 1, category: 'Pantry' },
  { id: '104', name: 'Basmati Rice 5kg', price: 7500, quantity: 1, category: 'Grains' },
  { id: '105', name: 'Azam Wheat Flour 2kg', price: 2200, quantity: 1, category: 'Pantry' },
  { id: '106', name: 'Cooking Oil 1L', price: 3000, quantity: 1, category: 'Pantry' },
  { id: '107', name: 'Salt 500g', price: 200, quantity: 1, category: 'Pantry' },
  { id: '108', name: 'Blue Band 250g', price: 1200, quantity: 1, category: 'Dairy' },
  { id: '109', name: 'Nido Milk Powder 400g', price: 5500, quantity: 1, category: 'Dairy' },
  { id: '110', name: 'Spaghetti 500g', price: 800, quantity: 1, category: 'Pantry' },
  { id: '111', name: 'Coca Cola 300ml', price: 500, quantity: 1, category: 'Beverages' },
  { id: '112', name: 'Irish Potatoes 5kg', price: 1800, quantity: 1, category: 'Fresh Produce' },
  { id: '113', name: 'Colgate Toothpaste', price: 1200, quantity: 1, category: 'Personal Care' },
  { id: '114', name: 'Geisha Soap', price: 700, quantity: 1, category: 'Personal Care' },
  { id: '115', name: 'Omo Detergent 500g', price: 1100, quantity: 1, category: 'Household' },
];

// Generate expanded inventory for infinite scroll demo (60 items)
export const BASE_INVENTORY: Product[] = Array.from({ length: 60 }).map((_, i) => {
  const baseItem = BASE_PRODUCTS[i % BASE_PRODUCTS.length];
  const batch = Math.floor(i / BASE_PRODUCTS.length);
  return {
    ...baseItem,
    id: `${baseItem.id}-${batch}`,
    name: batch === 0 ? baseItem.name : `${baseItem.name} (Batch ${batch + 1})`,
  };
});

// Pagination
export const ITEMS_PER_PAGE = 12;

// Mock User (for demo - will be replaced with auth)
export const MOCK_USER = {
  id: 'P-12345',
  name: 'Cpl. Peter Mugisha',
  serviceNumber: '123456',
  rank: 'Corporal',
  photoUrl: 'https://picsum.photos/200/200',
  quotaRemaining: 115000,
};
