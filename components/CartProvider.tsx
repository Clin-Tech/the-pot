'use client';

import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { CartItem, CartState, OrderType, CustomerDetails } from '@/lib/types';

type CartAction =
  | { type: 'ADD_ITEM'; item: CartItem }
  | { type: 'REMOVE_ITEM'; cartId: string }
  | { type: 'UPDATE_QUANTITY'; cartId: string; quantity: number }
  | { type: 'SET_ORDER_TYPE'; orderType: OrderType }
  | { type: 'SET_CUSTOMER_DETAILS'; details: Partial<CustomerDetails> }
  | { type: 'CLEAR_CART' };

const INITIAL_STATE: CartState = {
  items: [],
  orderType: 'delivery',
  customerDetails: { name: '', phone: '', address: '' },
};

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM':
      return { ...state, items: [...state.items, action.item] };
    case 'REMOVE_ITEM':
      return { ...state, items: state.items.filter((i) => i.cartId !== action.cartId) };
    case 'UPDATE_QUANTITY': {
      return {
        ...state,
        items: state.items.map((i) =>
          i.cartId === action.cartId
            ? { ...i, quantity: action.quantity, total: i.unitPrice * action.quantity }
            : i
        ),
      };
    }
    case 'SET_ORDER_TYPE':
      return { ...state, orderType: action.orderType };
    case 'SET_CUSTOMER_DETAILS':
      return {
        ...state,
        customerDetails: { ...state.customerDetails, ...action.details },
      };
    case 'CLEAR_CART':
      return INITIAL_STATE;
    default:
      return state;
  }
}

interface CartContextValue {
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
  itemCount: number;
  subtotal: number;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadState(): CartState {
  if (typeof window === 'undefined') return INITIAL_STATE;
  try {
    const saved = localStorage.getItem('the-pot-cart');
    return saved ? JSON.parse(saved) : INITIAL_STATE;
  } catch {
    return INITIAL_STATE;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, INITIAL_STATE, loadState);

  useEffect(() => {
    localStorage.setItem('the-pot-cart', JSON.stringify(state));
  }, [state]);

  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.total, 0);

  return (
    <CartContext.Provider value={{ state, dispatch, itemCount, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
