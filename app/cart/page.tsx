'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, MapPin, Store, Users } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import { OrderType } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

const ORDER_TYPES: { value: OrderType; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: 'delivery', label: 'Delivery', icon: <MapPin className="w-4 h-4" />, desc: 'Delivered to your door' },
  { value: 'pickup', label: 'Pickup', icon: <Store className="w-4 h-4" />, desc: 'Collect from us' },
  { value: 'walkin', label: 'Walk-in', icon: <Users className="w-4 h-4" />, desc: 'Eat with us' },
];

export default function CartPage() {
  const { state, dispatch, itemCount, subtotal } = useCart();
  const [address, setAddress] = useState(state.customerDetails.address);
  const router = useRouter();

  const handleQty = (cartId: string, qty: number) => {
    if (qty < 1) return;
    dispatch({ type: 'UPDATE_QUANTITY', cartId, quantity: qty });
  };

  const handleRemove = (cartId: string) => {
    dispatch({ type: 'REMOVE_ITEM', cartId });
  };

  const handleOrderType = (t: OrderType) => {
    dispatch({ type: 'SET_ORDER_TYPE', orderType: t });
  };

  const handleProceed = () => {
    if (state.orderType === 'delivery') {
      dispatch({ type: 'SET_CUSTOMER_DETAILS', details: { address } });
    }
    router.push('/checkout');
  };

  const canProceed =
    itemCount > 0 &&
    (state.orderType !== 'delivery' || address.trim().length > 3);

  if (itemCount === 0) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-7xl mb-6 opacity-40">🛒</div>
        <h2 className="font-display text-3xl font-semibold text-[#FDF0E0] mb-3">
          Your cart is empty
        </h2>
        <p className="text-[#9A7A60] mb-8 max-w-xs">
          You haven&apos;t added anything yet. Head to the menu to start building your order.
        </p>
        <Link
          href="/menu"
          className="inline-flex items-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold px-7 py-3.5 rounded-2xl transition-all duration-200 active:scale-95"
        >
          <ShoppingBag className="w-4 h-4" /> Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 pb-36">
      <div className="mb-8">
        <p className="text-[#E85D04] text-xs font-semibold uppercase tracking-[0.2em] mb-2">
          {itemCount} item{itemCount !== 1 ? 's' : ''}
        </p>
        <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold text-[#FDF0E0]">
          Your Order
        </h1>
      </div>

      {/* ── Cart Items ───────────────────────────────────────── */}
      <div className="space-y-3 mb-8">
        {state.items.map((item) => (
          <div
            key={item.cartId}
            className="bg-[#2D1200] border border-[#5C2800] rounded-2xl p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-[#FDF0E0] font-semibold text-base leading-tight">
                  {item.name}
                </h3>
                {item.portion && (
                  <span className="inline-block mt-1 text-xs bg-[#3D1800] border border-[#5C2800] text-[#C5A882] px-2 py-0.5 rounded-md">
                    {item.portion}
                  </span>
                )}
                {item.proteins.length > 0 && (
                  <p className="text-[#9A7A60] text-xs mt-1.5">
                    + {item.proteins.map((p) => p.name).join(', ')}
                  </p>
                )}
                <p className="text-[#E85D04] text-sm font-semibold mt-2">
                  {formatPrice(item.unitPrice)} ea
                </p>
              </div>

              <div className="flex flex-col items-end gap-3 flex-shrink-0">
                {/* Quantity */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleQty(item.cartId, item.quantity - 1)}
                    className="w-7 h-7 rounded-full border border-[#5C2800] bg-[#3D1800] flex items-center justify-center text-[#FDF0E0] hover:border-[#E85D04] transition-colors"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="font-display text-[#FDF0E0] font-semibold w-5 text-center text-sm">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => handleQty(item.cartId, item.quantity + 1)}
                    className="w-7 h-7 rounded-full border border-[#5C2800] bg-[#3D1800] flex items-center justify-center text-[#FDF0E0] hover:border-[#E85D04] transition-colors"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>

                {/* Total */}
                <p className="font-display text-[#FDF0E0] font-semibold text-base">
                  {formatPrice(item.total)}
                </p>

                {/* Remove */}
                <button
                  onClick={() => handleRemove(item.cartId)}
                  className="text-[#9A7A60] hover:text-red-400 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Order Type ──────────────────────────────────────── */}
      <div className="bg-[#2D1200] border border-[#5C2800] rounded-2xl p-5 mb-5">
        <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-4">
          Order Type
        </p>
        <div className="grid grid-cols-3 gap-2">
          {ORDER_TYPES.map((type) => (
            <button
              key={type.value}
              onClick={() => handleOrderType(type.value)}
              className={`flex flex-col items-center gap-1.5 py-3 px-2 rounded-xl border-2 transition-all duration-200 ${
                state.orderType === type.value
                  ? 'border-[#E85D04] bg-[#E85D04]/10 text-[#FDF0E0]'
                  : 'border-[#5C2800] bg-[#3D1800]/40 text-[#C5A882] hover:border-[#7A3800]'
              }`}
            >
              {type.icon}
              <span className="text-xs font-semibold">{type.label}</span>
              <span className="text-[10px] opacity-70 text-center leading-tight hidden sm:block">
                {type.desc}
              </span>
            </button>
          ))}
        </div>

        {/* Delivery address */}
        {state.orderType === 'delivery' && (
          <div className="mt-4">
            <label className="block text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-2">
              Delivery Address
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your full delivery address..."
              rows={2}
              className="w-full bg-[#3D1800] border border-[#5C2800] focus:border-[#E85D04] text-[#FDF0E0] placeholder-[#9A7A60] rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors"
            />
          </div>
        )}
      </div>

      {/* ── Order Summary ────────────────────────────────────── */}
      <div className="bg-[#2D1200] border border-[#5C2800] rounded-2xl p-5 mb-6">
        <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-4">
          Summary
        </p>
        <div className="space-y-2 mb-4">
          <div className="flex justify-between text-sm text-[#C5A882]">
            <span>Subtotal ({itemCount} items)</span>
            <span className="text-[#FDF0E0]">{formatPrice(subtotal)}</span>
          </div>
          {state.orderType === 'delivery' && (
            <div className="flex justify-between text-sm text-[#C5A882]">
              <span>Delivery fee</span>
              <span className="text-[#9A7A60] italic">Calculated at checkout</span>
            </div>
          )}
        </div>
        <div className="border-t border-[#5C2800] pt-3 flex justify-between items-center">
          <span className="font-display text-[#FDF0E0] font-semibold text-lg">Total</span>
          <span className="font-display text-[#E85D04] font-bold text-2xl">{formatPrice(subtotal)}</span>
        </div>
      </div>

      {/* ── CTA ─────────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-safe pb-4 pt-2 bg-gradient-to-t from-[#1C0A00] via-[#1C0A00]/90 to-transparent max-w-3xl mx-auto">
        <button
          onClick={handleProceed}
          disabled={!canProceed}
          className="w-full flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl transition-all duration-200 active:scale-95 shadow-xl shadow-[#E85D04]/25 text-base"
        >
          Proceed to Checkout <ArrowRight className="w-4 h-4" />
        </button>
        {state.orderType === 'delivery' && !address.trim() && (
          <p className="text-center text-[#9A7A60] text-xs mt-2">
            Please enter a delivery address to continue
          </p>
        )}
      </div>
    </div>
  );
}
