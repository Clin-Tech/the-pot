'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Clock, ChevronRight, CheckCircle2, ArrowLeft, Loader2 } from 'lucide-react';
import { useCart } from '@/components/CartProvider';
import { formatPrice, generateOrderId } from '@/lib/utils';

const ORDER_TYPE_LABELS: Record<string, string> = {
  delivery: 'Delivery',
  pickup: 'Pickup',
  walkin: 'Walk-in',
};

export default function CheckoutPage() {
  const { state, dispatch, itemCount, subtotal } = useCart();
  const router = useRouter();

  const [name, setName] = useState(state.customerDetails.name);
  const [phone, setPhone] = useState(state.customerDetails.phone);
  const [address, setAddress] = useState(state.customerDetails.address);
  const [loading, setLoading] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);

  if (itemCount === 0 && !orderId) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4 opacity-40">🛒</div>
        <p className="text-[#C5A882] mb-6">Your cart is empty.</p>
        <Link href="/menu" className="text-[#E85D04] hover:underline">
          Back to menu
        </Link>
      </div>
    );
  }

  const canSubmit =
    name.trim().length > 0 &&
    phone.trim().length >= 7 &&
    (state.orderType !== 'delivery' || address.trim().length > 3);

  const handleConfirm = () => {
    if (!canSubmit) return;
    setLoading(true);
    dispatch({ type: 'SET_CUSTOMER_DETAILS', details: { name, phone, address } });

    setTimeout(() => {
      const id = generateOrderId();
      setOrderId(id);
      setLoading(false);
      setTimeout(() => {
        dispatch({ type: 'CLEAR_CART' });
        router.push(`/order-status?id=${id}`);
      }, 2500);
    }, 1800);
  };

  if (orderId) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-4 text-center">
        <div className="anim-scale-in bg-[#2D1200] border border-[#5C2800] rounded-3xl p-10 max-w-sm w-full">
          <div className="w-20 h-20 rounded-full bg-[#E85D04]/15 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-[#E85D04]" />
          </div>
          <h2 className="font-display text-[#FDF0E0] text-3xl font-semibold mb-2">
            Order Confirmed!
          </h2>
          <p className="text-[#9A7A60] text-sm mb-6">
            We&apos;ve received your order and we&apos;re getting started.
          </p>
          <div className="bg-[#3D1800] border border-[#5C2800] rounded-xl px-4 py-3 mb-6">
            <p className="text-[#9A7A60] text-xs mb-1">Order ID</p>
            <p className="font-display text-[#E85D04] text-2xl font-bold tracking-widest">
              {orderId}
            </p>
          </div>
          <p className="text-[#9A7A60] text-xs animate-pulse">
            Redirecting to order status...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 pb-36">
      <div className="mb-8">
        <Link
          href="/cart"
          className="inline-flex items-center gap-1.5 text-[#C5A882] hover:text-[#FDF0E0] text-sm mb-4 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to cart
        </Link>
        <p className="text-[#E85D04] text-xs font-semibold uppercase tracking-[0.2em] mb-2">
          Almost there
        </p>
        <h1 className="font-display text-[clamp(2rem,5vw,3rem)] font-semibold text-[#FDF0E0]">
          Checkout
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* ── Customer form ─────────────────────────────────── */}
        <div className="lg:col-span-3 space-y-5">
          <div className="bg-[#2D1200] border border-[#5C2800] rounded-2xl p-5">
            <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-4">
              Your Details
            </p>
            <div className="space-y-3">
              <div>
                <label className="block text-[#C5A882] text-xs mb-1.5">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Amina Johnson"
                  className="w-full bg-[#3D1800] border border-[#5C2800] focus:border-[#E85D04] text-[#FDF0E0] placeholder-[#9A7A60] rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[#C5A882] text-xs mb-1.5">Phone Number *</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 08012345678"
                  className="w-full bg-[#3D1800] border border-[#5C2800] focus:border-[#E85D04] text-[#FDF0E0] placeholder-[#9A7A60] rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                />
              </div>
              {state.orderType === 'delivery' && (
                <div>
                  <label className="block text-[#C5A882] text-xs mb-1.5">
                    Delivery Address *
                  </label>
                  <textarea
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Full address with landmark..."
                    rows={3}
                    className="w-full bg-[#3D1800] border border-[#5C2800] focus:border-[#E85D04] text-[#FDF0E0] placeholder-[#9A7A60] rounded-xl px-4 py-3 text-sm outline-none resize-none transition-colors"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Delivery time notice */}
          <div className="flex items-center gap-3 bg-[#E85D04]/10 border border-[#E85D04]/30 rounded-2xl px-4 py-3">
            <Clock className="w-5 h-5 text-[#E85D04] flex-shrink-0" />
            <div>
              <p className="text-[#FDF0E0] text-sm font-semibold">
                {state.orderType === 'delivery' ? 'Ready in 45–60 mins' : 'Ready in 30–45 mins'}
              </p>
              <p className="text-[#9A7A60] text-xs mt-0.5">
                {ORDER_TYPE_LABELS[state.orderType]} •{' '}
                {state.orderType === 'delivery'
                  ? 'We\'ll call before delivery'
                  : 'We\'ll notify you when ready'}
              </p>
            </div>
          </div>
        </div>

        {/* ── Order summary ────────────────────────────────── */}
        <div className="lg:col-span-2">
          <div className="bg-[#2D1200] border border-[#5C2800] rounded-2xl p-5 sticky top-24">
            <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-4">
              Order Summary
            </p>

            <div className="space-y-3 mb-4 max-h-60 overflow-y-auto pr-1">
              {state.items.map((item) => (
                <div key={item.cartId} className="flex justify-between gap-3 text-sm">
                  <div className="flex-1 min-w-0">
                    <p className="text-[#FDF0E0] font-medium truncate">{item.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {item.portion && (
                        <span className="text-[10px] bg-[#3D1800] border border-[#5C2800] text-[#C5A882] px-1.5 py-0.5 rounded">
                          {item.portion}
                        </span>
                      )}
                      {item.proteins.length > 0 && (
                        <span className="text-[10px] text-[#9A7A60] truncate">
                          +{item.proteins.map((p) => p.name).join(', ')}
                        </span>
                      )}
                    </div>
                    <p className="text-[#9A7A60] text-xs mt-0.5">× {item.quantity}</p>
                  </div>
                  <p className="text-[#FDF0E0] font-semibold flex-shrink-0">
                    {formatPrice(item.total)}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-[#5C2800] pt-3 space-y-2">
              <div className="flex justify-between text-sm text-[#C5A882]">
                <span>Subtotal</span>
                <span className="text-[#FDF0E0]">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm text-[#C5A882]">
                <span>Order type</span>
                <span className="text-[#FDF0E0]">{ORDER_TYPE_LABELS[state.orderType]}</span>
              </div>
            </div>

            <div className="border-t border-[#5C2800] mt-3 pt-3 flex justify-between">
              <span className="font-display text-[#FDF0E0] font-semibold text-xl">Total</span>
              <span className="font-display text-[#E85D04] font-bold text-2xl">
                {formatPrice(subtotal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Pay CTA ─────────────────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-safe pb-4 pt-2 bg-gradient-to-t from-[#1C0A00] via-[#1C0A00]/90 to-transparent max-w-5xl mx-auto">
        <button
          onClick={handleConfirm}
          disabled={!canSubmit || loading}
          className="w-full flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold py-4 rounded-2xl transition-all duration-200 active:scale-95 shadow-xl shadow-[#E85D04]/25 text-base"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" /> Processing Order...
            </>
          ) : (
            <>
              Confirm & Pay — {formatPrice(subtotal)}
              <ChevronRight className="w-4 h-4" />
            </>
          )}
        </button>
        {!canSubmit && !loading && (
          <p className="text-center text-[#9A7A60] text-xs mt-2">
            Please fill in all required fields to continue
          </p>
        )}
      </div>
    </div>
  );
}
