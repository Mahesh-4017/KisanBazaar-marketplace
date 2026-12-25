export type ProductCategory = 'tractor' | 'part' | 'accessory';

export interface DbProduct {
  id: string;
  name: string;
  category: ProductCategory;
  brand: string;
  price: number;
  stock: number;
  horsepower: number | null;
  condition: 'New' | 'Used';
  part_type: string | null;
  part_number: string | null;
  location: string | null;
  year: number | null;
  hours_used: number | null;
  description: string;
  compatible_models: string[];
  photos: string[];
  published: boolean;
  is_sample: boolean;
  created_at: string;
  updated_at: string;
}

export interface DbEnquiry {
  id: string;
  type: 'quote' | 'test_drive';
  product_id: string | null;
  product_name: string;
  customer_name: string;
  phone: string;
  preferred_date: string | null;
  message: string;
  status: 'new' | 'contacted' | 'closed';
  created_at: string;
}

export interface DbOrderItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface DbOrder {
  id: string;
  reference: string;
  customer_name: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  payment_method: string;
  items: DbOrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'test_order' | 'confirmed' | 'shipped' | 'cancelled';
  created_at: string;
}

export interface DbUser {
  id: string;
  uid?: string;
  displayName?: string;
  name?: string;
  email?: string;
  phone?: string;
  state?: string;
  role?: 'buyer' | 'seller';
  created_at?: string;
  lastActiveAt?: string;
}

export interface DbRating {
  id: string;
  productId: string;
  productName?: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  created_at: string;
}
