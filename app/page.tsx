import Link from 'next/link';
import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { FEATURED_ITEMS } from '@/lib/data';
import { formatPrice } from '@/lib/utils';

const HOW_IT_WORKS = [
  {
    title: 'Browse the Menu',
    desc: 'Explore our curated selection of Nigerian classics, crafted fresh daily.',
    icon: '📋',
  },
  {
    title: 'Build Your Order',
    desc: 'Choose portions, add proteins, and customise exactly how you want it.',
    icon: '🛒',
  },
  {
    title: 'We Deliver',
    desc: 'Sit back. Your food arrives hot, packed with love, in 45–60 minutes.',
    icon: '🏍️',
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className="relative min-h-[calc(100vh-64px)] flex flex-col items-center justify-center overflow-hidden px-4 py-16">
        {/* Radial glows */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#E85D04]/8 blur-[130px]" />
          <div className="absolute top-1/4 right-1/3 w-[300px] h-[300px] rounded-full bg-[#D4A843]/6 blur-[90px]" />
        </div>

        {/* Ghost text */}
        <div aria-hidden className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
          <span className="font-display font-bold text-[20vw] leading-none text-[#FDF0E0]/[0.018] whitespace-nowrap">
            THE POT
          </span>
        </div>

        {/* Floating emojis */}
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <span className="absolute top-[18%] left-[7%]   text-4xl opacity-20 anim-float delay-100">🍛</span>
          <span className="absolute top-[30%] right-[9%]  text-3xl opacity-15 anim-float delay-400">🦐</span>
          <span className="absolute bottom-[28%] left-[11%] text-3xl opacity-15 anim-float delay-200">🍗</span>
          <span className="absolute bottom-[22%] right-[7%] text-4xl opacity-20 anim-float delay-600">🫕</span>
          <span className="absolute top-[54%] left-[4%]   text-2xl opacity-10 anim-float delay-300">🌶️</span>
          <span className="absolute top-[42%] right-[4%]  text-2xl opacity-10 anim-float delay-500">🥚</span>
        </div>

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="anim-fade-up delay-100 inline-flex items-center gap-2 bg-[#2D1200] border border-[#5C2800] text-[#C5A882] text-xs font-medium px-4 py-1.5 rounded-full mb-8 tracking-widest uppercase">
            <Sparkles className="w-3 h-3 text-[#E85D04]" />
            Now Taking Orders
          </div>

          <h1 className="anim-fade-up delay-200 font-display font-bold leading-none mb-4">
            <span className="block text-[clamp(4.5rem,13vw,10rem)] shimmer-text">The Pot</span>
          </h1>

          <p className="anim-fade-up delay-300 font-display italic text-[clamp(1.2rem,3vw,2rem)] text-[#C5A882] mb-3 tracking-wide">
            Cooked with soul.
          </p>

          <p className="anim-fade-up delay-400 text-[#9A7A60] text-sm sm:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Authentic Nigerian food — jollof rice, fried rice, moin-moin and more.
            Made fresh, delivered with love.
          </p>

          <div className="anim-fade-up delay-500 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 active:scale-95 shadow-xl shadow-[#E85D04]/25 text-base w-full sm:w-auto justify-center"
            >
              Order Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 border border-[#5C2800] hover:border-[#7A3800] text-[#C5A882] hover:text-[#FDF0E0] font-medium px-8 py-4 rounded-2xl transition-all duration-200 text-base w-full sm:w-auto justify-center"
            >
              See the menu
            </Link>
          </div>

          <div className="anim-fade-up delay-600 flex items-center justify-center gap-6 mt-12 text-[#9A7A60] text-xs">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#E85D04]" />
              45–60 min delivery
            </span>
            <span className="w-px h-3 bg-[#5C2800]" />
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#E85D04]" />
              Lagos-wide
            </span>
            <span className="w-px h-3 bg-[#5C2800]" />
            <span>Fresh daily</span>
          </div>
        </div>
      </section>

      {/* ── Featured Dishes ─────────────────────────────────── */}
      <section className="px-4 py-20 max-w-6xl mx-auto w-full">
        <div className="mb-12 text-center">
          <p className="text-[#E85D04] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            Crowd Favourites
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold text-[#FDF0E0]">
            Our Signatures
          </h2>
          <p className="text-[#9A7A60] mt-3 max-w-md mx-auto text-sm">
            Dishes our customers keep coming back for. Every pot made with intention.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {FEATURED_ITEMS.map((item, i) => (
            <div
              key={item.id}
              className={`anim-scale-in delay-${(i + 1) * 100} card-lift bg-[#2D1200] border border-[#5C2800] rounded-2xl overflow-hidden`}
            >
              <div className="h-36 bg-gradient-to-br from-[#3D1800] to-[#2D1200] flex items-center justify-center relative">
                <span className="text-6xl">{item.emoji}</span>
                <div className="absolute inset-0 bg-gradient-to-t from-[#2D1200]/50 to-transparent" />
              </div>
              <div className="p-4">
                <h3 className="font-display text-[#FDF0E0] font-semibold text-lg leading-tight mb-1">
                  {item.name}
                </h3>
                {item.description && (
                  <p className="text-[#9A7A60] text-xs mb-3 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                )}
                <p className="text-[#E85D04] text-sm font-semibold">
                  From{' '}
                  {formatPrice(
                    item.portions ? item.portions[0].price : (item.price ?? 0)
                  )}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-[#C5A882] hover:text-[#E85D04] font-medium transition-colors text-sm"
          >
            View full menu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* ── Divider ─────────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="border-t border-[#5C2800]/40" />
      </div>

      {/* ── How It Works ────────────────────────────────────── */}
      <section className="px-4 py-20 max-w-6xl mx-auto w-full">
        <div className="mb-14 text-center">
          <p className="text-[#E85D04] text-xs font-semibold uppercase tracking-[0.2em] mb-3">
            Simple Process
          </p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-semibold text-[#FDF0E0]">
            How It Works
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <div
            aria-hidden
            className="hidden md:block absolute top-10 left-[calc(16.667%+32px)] right-[calc(16.667%+32px)] h-px border-t border-dashed border-[#5C2800]"
          />
          {HOW_IT_WORKS.map((step, i) => (
            <div
              key={step.title}
              className={`anim-fade-up delay-${(i + 1) * 200} bg-[#2D1200] border border-[#5C2800] rounded-2xl p-6 text-center`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#3D1800] border border-[#5C2800] flex items-center justify-center text-3xl mx-auto mb-5 relative">
                {step.icon}
                <span className="absolute -top-2 -right-2 bg-[#E85D04] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-display text-[#FDF0E0] font-semibold text-xl mb-2">
                {step.title}
              </h3>
              <p className="text-[#9A7A60] text-sm leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="group inline-flex items-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 active:scale-95 shadow-xl shadow-[#E85D04]/25 text-base"
          >
            Start Your Order
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="border-t border-[#5C2800]/50 py-10 px-4">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-[#9A7A60] text-xs">
          <div className="flex items-center gap-2">
            <span className="font-display text-[#C5A882] text-lg font-semibold">The Pot</span>
            <span className="italic">— Cooked with soul</span>
          </div>
          <p>© {new Date().getFullYear()} The Pot. All rights reserved.</p>
        </div>
      </footer>

      {/* ── Mobile sticky CTA ───────────────────────────────── */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden px-4 pb-safe pb-4 pt-2 bg-gradient-to-t from-[#1C0A00] via-[#1C0A00]/90 to-transparent">
        <Link
          href="/menu"
          className="flex items-center justify-center gap-2 w-full bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold py-4 rounded-2xl transition-all active:scale-95 shadow-xl shadow-[#E85D04]/25 text-base"
        >
          Order Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </>
  );
}
