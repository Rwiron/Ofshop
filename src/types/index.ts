// Checkout flow steps (using const object pattern for erasableSyntaxOnly compatibility)
export const CheckoutStep = {
  WELCOME: 0,
  SELECT_BRANCH: 1,
  IDENTIFY: 2,
  OTP_VERIFICATION: 3,
  CONFIRM_IDENTITY: 4,
  SCAN: 5,
  PAYMENT_METHOD: 6,
  SUCCESS: 7,
} as const;

export type CheckoutStep = (typeof CheckoutStep)[keyof typeof CheckoutStep];

// User/Member types
export interface User {
  id: string;
  name: string;
  serviceNumber: string;
  rank: string;
  photoUrl?: string;
  quotaRemaining: number;
}

// Product types
export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  category?: string;
  barcode?: string;
  scannedByAi?: boolean;
}

// Cart types
export interface Cart {
  items: Product[];
  total: number;
}

// Branch types
export interface Branch {
  id: string;
  name: string;
  type: string;
  icon: string;
}

// Chat types
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: Date;
}

// Recognized product from AI scanner
export interface RecognizedProduct {
  name: string;
  price: number;
  confidence: number;
}

// Identification method
export type IdentifyMethod = 'SERVICE' | 'ID';
