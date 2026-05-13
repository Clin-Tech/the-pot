'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, UtensilsCrossed } from 'lucide-react';
import { useCart } from '@/components/CartProvider';

export default function Navbar() {
  const pathname = usePathname();
  const { itemCount } = useCart();

  const links = [
    { href: '/', label: 'Home' },
    { href: '/menu', label: 'Menu' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#1C0A00]/95 backdrop-blur-md border-b border-[#5C2800]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-full bg-[#E85D04] flex items-center justify-center flex-shrink-0 group-hover:bg-[#FF7225] transition-colors">
            <UtensilsCrossed className="w-4 h-4 text-white" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-display text-[#FDF0E0] text-lg font-semibold tracking-wide">
              The Pot
            </span>
            <span className="text-[#C5A882] text-[10px] tracking-widest uppercase hidden sm:block">
              Cooked with soul
            </span>
          </div>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-[#E85D04] ${
                pathname === href ? 'text-[#E85D04]' : 'text-[#C5A882]'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* Cart */}
        <Link href="/cart" className="relative group">
          <div className="flex items-center gap-2 bg-[#2D1200] hover:bg-[#3D1800] border border-[#5C2800] hover:border-[#E85D04] text-[#FDF0E0] px-3 py-2 rounded-full transition-all duration-200">
            <ShoppingBag className="w-4 h-4" />
            <span className="text-sm font-medium hidden sm:block">Cart</span>
            {itemCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-[#E85D04] text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                {itemCount > 9 ? '9+' : itemCount}
              </span>
            )}
          </div>
        </Link>
      </div>
    </header>
  );
}
