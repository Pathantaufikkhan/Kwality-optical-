export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  images?: string[];
  description: string;
  style: 'Classic' | 'Modern' | 'Bold' | 'Retro';
  material: 'Metal' | 'Plastic' | 'Wood' | 'Acetate';
  color: 'Black' | 'Silver' | 'Brown' | 'Gold' | 'Tortoise';
  brand: string;
  faceShape: 'Round' | 'Oval' | 'Square' | 'Heart';
};

export type LensType = {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  image: string;
};

export type CartItem = {
  productId: string;
  quantity: number;
  price: number;
  name: string;
};


export type Order = {
    id: string;
    userId?: string; // Optional: for registered users
    customerName: string;
    customerEmail: string;
    items: CartItem[];
    totalAmount: number;
    status: 'Unfulfilled' | 'Fulfilled' | 'Cancelled';
    createdAt: string;
};
