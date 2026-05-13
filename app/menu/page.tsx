'use client';

import { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { MENU_ITEMS } from '@/lib/data';
import { MenuItem, Category } from '@/lib/types';
import { formatPrice } from '@/lib/utils';
import AddToOrderModal from '@/components/AddToOrderModal';

type Tab = 'all' | Category;

const TABS: { label: string; value: Tab }[] = [
  { label: 'All', value: 'all' },
  { label: 'Rice & More', value: 'rice' },
  { label: 'Proteins', value: 'protein' },
  { label: 'Extras', value: 'extra' },
];

function RiceCard({ item, onOrder }: { item: MenuItem; onOrder: () => void }) {
  return (
    <div className="card-lift bg-[#2D1200] border border-[#5C2800] rounded-2xl overflow-hidden flex flex-col">
      <div className="h-28 bg-gradient-to-br from-[#3D1800] to-[#2D1200] flex items-center justify-center relative flex-shrink-0">
        <span className="text-5xl">{item.emoji}</span>
        <div className="absolute inset-0 bg-gradient-to-t from-[#2D1200]/40 to-transparent" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-[#FDF0E0] font-semibold text-lg leading-tight mb-1">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-[#9A7A60] text-xs leading-relaxed mb-3 line-clamp-2 flex-1">
            {item.description}
          </p>
        )}
        {/* Portion prices */}
        {item.portions && (
          <div className="flex gap-1.5 mb-4 flex-wrap">
            {item.portions.map((p) => (
              <span
                key={p.size}
                className="bg-[#3D1800] border border-[#5C2800] rounded-lg px-2.5 py-1 text-xs text-[#C5A882]"
              >
                <span className="text-[#FDF0E0] font-semibold">{p.size}</span>{' '}
                {formatPrice(p.price)}
              </span>
            ))}
          </div>
        )}
        <button
          onClick={onOrder}
          className="mt-auto w-full flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold py-2.5 rounded-xl transition-all duration-200 active:scale-95 text-sm"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Order
        </button>
      </div>
    </div>
  );
}

function ProteinCard({ item, onOrder }: { item: MenuItem; onOrder: () => void }) {
  return (
    <div className="card-lift bg-[#2D1200] border border-[#5C2800] rounded-2xl overflow-hidden flex flex-col">
      <div className="h-20 bg-gradient-to-br from-[#3D1800] to-[#2D1200] flex items-center justify-center relative flex-shrink-0">
        <span className="text-4xl">{item.emoji}</span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-[#FDF0E0] font-semibold text-base leading-tight mb-1 flex-1">
          {item.name}
        </h3>
        <p className="text-[#E85D04] font-semibold text-sm mb-3">{formatPrice(item.price ?? 0)}</p>
        <button
          onClick={onOrder}
          className="w-full flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold py-2.5 rounded-xl transition-all duration-200 active:scale-95 text-sm"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Order
        </button>
      </div>
    </div>
  );
}

function ExtraCard({ item, onOrder }: { item: MenuItem; onOrder: () => void }) {
  return (
    <div className="card-lift bg-[#2D1200] border border-[#5C2800] rounded-2xl overflow-hidden flex flex-col">
      <div className="h-28 bg-gradient-to-br from-[#3D1800] to-[#2D1200] flex items-center justify-center relative flex-shrink-0">
        <span className="text-5xl">{item.emoji}</span>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-[#FDF0E0] font-semibold text-lg leading-tight mb-1">
          {item.name}
        </h3>
        {item.description && (
          <p className="text-[#9A7A60] text-xs leading-relaxed mb-3 flex-1 line-clamp-2">
            {item.description}
          </p>
        )}
        <div className="mb-4">
          <span className="text-[#E85D04] font-semibold text-sm">{formatPrice(item.price ?? 0)}</span>
          {item.id !== 'ekuru' && (
            <span className="text-[#9A7A60] text-xs ml-1">/wrap</span>
          )}
          {item.minQuantity && item.minQuantity > 1 && (
            <span className="ml-2 text-xs text-[#C5A882] bg-[#3D1800] border border-[#5C2800] px-2 py-0.5 rounded-full">
              min. {item.minQuantity} wraps
            </span>
          )}
        </div>
        <button
          onClick={onOrder}
          className="mt-auto w-full flex items-center justify-center gap-2 bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold py-2.5 rounded-xl transition-all duration-200 active:scale-95 text-sm"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          Add to Order
        </button>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [activeTab, setActiveTab] = useState<Tab>('all');
  const [modalItem, setModalItem] = useState<MenuItem | null>(null);

  const filtered =
    activeTab === 'all' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === activeTab);

  const grouped = {
    rice: filtered.filter((i) => i.category === 'rice'),
    protein: filtered.filter((i) => i.category === 'protein'),
    extra: filtered.filter((i) => i.category === 'extra'),
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 py-10 pb-28">
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#E85D04] text-xs font-semibold uppercase tracking-[0.2em] mb-2">
            Full Selection
          </p>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-semibold text-[#FDF0E0] leading-none">
            The Menu
          </h1>
          <p className="text-[#9A7A60] mt-2 text-sm">
            All prices include packaging. Delivery fee applied at checkout.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-1 scrollbar-hide">
          {TABS.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab.value
                  ? 'bg-[#E85D04] text-white shadow-lg shadow-[#E85D04]/20'
                  : 'bg-[#2D1200] border border-[#5C2800] text-[#C5A882] hover:border-[#7A3800] hover:text-[#FDF0E0]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Rice section */}
        {grouped.rice.length > 0 && (
          <section className="mb-12">
            {activeTab === 'all' && (
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">🍚</span>
                <h2 className="font-display text-[#FDF0E0] text-2xl font-semibold">
                  Rice & Porridge
                </h2>
                <div className="flex-1 border-t border-[#5C2800]/50" />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {grouped.rice.map((item) => (
                <RiceCard key={item.id} item={item} onOrder={() => setModalItem(item)} />
              ))}
            </div>
          </section>
        )}

        {/* Proteins section */}
        {grouped.protein.length > 0 && (
          <section className="mb-12">
            {activeTab === 'all' && (
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">🥩</span>
                <h2 className="font-display text-[#FDF0E0] text-2xl font-semibold">
                  Protein Add-ons
                </h2>
                <div className="flex-1 border-t border-[#5C2800]/50" />
              </div>
            )}
            <p className="text-[#9A7A60] text-xs mb-4">
              Order standalone or add to any rice dish when ordering.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {grouped.protein.map((item) => (
                <ProteinCard key={item.id} item={item} onOrder={() => setModalItem(item)} />
              ))}
            </div>
          </section>
        )}

        {/* Extras section */}
        {grouped.extra.length > 0 && (
          <section>
            {activeTab === 'all' && (
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">🫕</span>
                <h2 className="font-display text-[#FDF0E0] text-2xl font-semibold">
                  Extras
                </h2>
                <div className="flex-1 border-t border-[#5C2800]/50" />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {grouped.extra.map((item) => (
                <ExtraCard key={item.id} item={item} onOrder={() => setModalItem(item)} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Modal */}
      <AddToOrderModal item={modalItem} onClose={() => setModalItem(null)} />
    </>
  );
}
