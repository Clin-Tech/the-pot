export type PortionSize = '2L' | '3L' | '4L';
export type Category = 'rice' | 'protein' | 'extra';
export type OrderType = 'delivery' | 'pickup' | 'walkin';

export interface PortionPrice {
  size: PortionSize;
  price: number;
}

export interface ProteinAddon {
  id: string;
  name: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Category;
  portions?: PortionPrice[];
  price?: number;
  minQuantity?: number;
  emoji: string;
  description?: string;
  featured?: boolean;
}

export interface SelectedProtein {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartId: string;
  menuItemId: string;
  name: string;
  category: Category;
  portion?: PortionSize;
  basePrice: number;
  proteins: SelectedProtein[];
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface CustomerDetails {
  name: string;
  phone: string;
  address: string;
}

export interface CartState {
  items: CartItem[];
  orderType: OrderType;
  customerDetails: CustomerDetails;
}
