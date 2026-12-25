export interface NavItem {
  label: string;
  labelHindi: string;
  href: string;
}

export interface Category {
  id: string;
  name: string;
  nameHindi: string;
  icon: string;
  count: number;
  description?: string;
  image?: string;
}

export type EquipmentCondition = 'New' | 'Excellent' | 'Good' | 'Fair';

export interface Listing {
  id: string;
  title: string;
  titleHindi: string;
  price: number;
  category: string;
  location: string;
  image: string;
  year: number;
  hoursUsed?: number;
  condition: EquipmentCondition;
  isFeatured?: boolean;
  discount?: number;
  brand?: string;
  horsepower?: number;
  drive?: '2WD' | '4WD';
}
