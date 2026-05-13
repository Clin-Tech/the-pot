'use client';

import { useEffect, useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, ChefHat, Package, Bike, Home, ArrowRight } from 'lucide-react';

const STEPS = [
  {
    id: 0,
    label: 'Order Received',
    desc: "We've got your order and are confirming details.",
    icon: Check,
    emoji: '✅',
  },
  {
    id: 1,
    label: 'Being Prepared',
    desc: 'Our chefs are cooking your food fresh, right now.',
    icon: ChefHat,
    emoji: '👨‍🍳',
  },
  {
    id: 2,
    label: 'Out for Delivery',
    desc: "Your order is on its way. Shouldn't be long!",
    icon: Bike,
    emoji: '🏍️',
  },
  {
    id: 3,
    label: 'Delivered',
    desc: 'Enjoy your meal! Cooked with soul, delivered with love.',
    icon: Home,
    emoji: '🎉',
  },
];

function OrderStatusContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id') ?? 'TP-XXXXXX';
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => {
      setStep((s) => {
        if (s >= STEPS.length - 1) {
          clearInterval(timer);
          setDone(true);
          return s;
        }
        return s + 1;
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [done]);

  const progress = (step / (STEPS.length - 1)) * 100;

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-10">
        <p className="text-[#E85D04] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
          {done ? 'Delivered!' : 'In Progress'}
        </p>
        <h1 className="font-display text-[clamp(2rem,6vw,3rem)] font-semibold text-[#FDF0E0] mb-4">
          {done ? 'Enjoy your meal! 🎉' : 'Your order is on its way'}
        </h1>

        {/* Order ID chip */}
        <div className="inline-flex items-center gap-2 bg-[#2D1200] border border-[#5C2800] rounded-full px-4 py-2">
          <Package className="w-3.5 h-3.5 text-[#E85D04]" />
          <span className="text-[#C5A882] text-xs">Order</span>
          <span className="font-display text-[#E85D04] font-bold text-sm tracking-widest">
            {orderId}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative mb-8">
        <div className="h-1.5 bg-[#3D1800] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#E85D04] rounded-full transition-all duration-700 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-right text-[#9A7A60] text-xs mt-1.5">
          Step {step + 1} of {STEPS.length}
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-3">
        {STEPS.map((s) => {
          const isCompleted = step > s.id;
          const isActive = step === s.id;
          const isPending = step < s.id;
          const Icon = s.icon;

          return (
            <div
              key={s.id}
              className={`flex items-start gap-4 p-4 rounded-2xl border transition-all duration-500 ${
                isActive
                  ? 'bg-[#E85D04]/10 border-[#E85D04]/40'
                  : isCompleted
                  ? 'bg-[#2D1200] border-[#5C2800]'
                  : 'bg-[#2D1200]/50 border-[#5C2800]/40 opacity-50'
              }`}
            >
              {/* Step indicator */}
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-500 ${
                  isCompleted
                    ? 'bg-[#E85D04] text-white'
                    : isActive
                    ? 'bg-[#E85D04]/20 border-2 border-[#E85D04] text-[#E85D04]'
                    : 'bg-[#3D1800] border border-[#5C2800] text-[#9A7A60]'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : isActive ? (
                  <span className="text-lg">{s.emoji}</span>
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <p
                    className={`font-display font-semibold text-base ${
                      isActive || isCompleted ? 'text-[#FDF0E0]' : 'text-[#C5A882]'
                    }`}
                  >
                    {s.label}
                  </p>
                  {isActive && !done && (
                    <span className="flex items-center gap-1 text-[#E85D04] text-xs font-medium flex-shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E85D04] animate-pulse" />
                      Live
                    </span>
                  )}
                  {isCompleted && (
                    <span className="text-[#9A7A60] text-[10px] flex-shrink-0">Done</span>
                  )}
                </div>
                <p
                  className={`text-xs mt-0.5 leading-relaxed ${
                    isActive ? 'text-[#C5A882]' : 'text-[#9A7A60]'
                  }`}
                >
                  {s.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA after delivery */}
      {done && (
        <div className="mt-10 text-center anim-fade-up">
          <p className="text-[#C5A882] text-sm mb-6">
            Thank you for ordering with The Pot. We&apos;d love to see you again!
          </p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold px-7 py-3.5 rounded-2xl transition-all active:scale-95 shadow-xl shadow-[#E85D04]/25"
          >
            Order Again <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      {/* Demo note */}
      {!done && (
        <p className="text-center text-[#9A7A60] text-[10px] mt-8 italic">
          Demo mode — status auto-advances every 3 seconds
        </p>
      )}
    </div>
  );
}

export default function OrderStatusPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#E85D04] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <OrderStatusContent />
    </Suspense>
  );
}
