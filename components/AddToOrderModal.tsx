'use client';

import { useState, useEffect, useCallback } from 'react';
import { X, Plus, Minus, Check } from 'lucide-react';
import { MenuItem, CartItem, PortionSize, SelectedProtein } from '@/lib/types';
import { PROTEINS } from '@/lib/data';
import { formatPrice } from '@/lib/utils';
import { useCart } from './CartProvider';

interface AddToOrderModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function AddToOrderModal({ item, onClose }: AddToOrderModalProps) {
  const { dispatch } = useCart();
  const [portion, setPortion] = useState<PortionSize>('2L');
  const [selectedProteins, setSelectedProteins] = useState<SelectedProtein[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (item) {
      const minQty = item.minQuantity ?? 1;
      setQuantity(minQty);
      setPortion('2L');
      setSelectedProteins([]);
      requestAnimationFrame(() => setVisible(true));
    } else {
      setVisible(false);
    }
  }, [item]);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(onClose, 350);
  }, [onClose]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === 'Escape' && handleClose();
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [handleClose]);

  if (!item) return null;

  const getBasePrice = (): number => {
    if (item.category === 'rice') {
      return item.portions?.find((p) => p.size === portion)?.price ?? 0;
    }
    return item.price ?? 0;
  };

  const proteinsTotal = selectedProteins.reduce((sum, p) => sum + p.price, 0);
  const unitPrice = getBasePrice() + proteinsTotal;
  const total = unitPrice * quantity;

  const toggleProtein = (id: string) => {
    const protein = PROTEINS.find((p) => p.id === id);
    if (!protein) return;
    setSelectedProteins((prev) =>
      prev.some((p) => p.id === id)
        ? prev.filter((p) => p.id !== id)
        : [...prev, { id: protein.id, name: protein.name, price: protein.price }]
    );
  };

  const handleAdd = () => {
    const cartItem: CartItem = {
      cartId: `${item.id}-${Date.now()}`,
      menuItemId: item.id,
      name: item.name,
      category: item.category,
      portion: item.category === 'rice' ? portion : undefined,
      basePrice: getBasePrice(),
      proteins: selectedProteins,
      quantity,
      unitPrice,
      total,
    };
    dispatch({ type: 'ADD_ITEM', item: cartItem });
    handleClose();
  };

  const minQty = item.minQuantity ?? 1;
  const isExtra = item.category === 'extra';

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={handleClose}
      />

      {/* Sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-[70] bg-[#2D1200] rounded-t-3xl border-t border-[#5C2800] max-h-[92vh] overflow-hidden flex flex-col transition-transform duration-[350ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 rounded-full bg-[#5C2800]" />
        </div>

        {/* Header */}
        <div className="flex items-start justify-between px-5 pt-2 pb-4 border-b border-[#5C2800]/60 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-[#3D1800] flex items-center justify-center text-3xl flex-shrink-0">
              {item.emoji}
            </div>
            <div>
              <h3 className="font-display text-[#FDF0E0] text-xl font-semibold leading-tight">
                {item.name}
              </h3>
              {item.description && (
                <p className="text-[#C5A882] text-xs mt-0.5 leading-relaxed max-w-xs">
                  {item.description}
                </p>
              )}
            </div>
          </div>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-[#3D1800] hover:bg-[#5C2800] flex items-center justify-center text-[#C5A882] hover:text-[#FDF0E0] transition-colors flex-shrink-0 ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-5 py-4 space-y-5">
          {/* Portion selector – rice only */}
          {item.category === 'rice' && item.portions && (
            <div>
              <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-3">
                Choose Portion
              </p>
              <div className="grid grid-cols-3 gap-2">
                {item.portions.map((p) => (
                  <button
                    key={p.size}
                    onClick={() => setPortion(p.size)}
                    className={`flex flex-col items-center py-3 px-2 rounded-xl border-2 transition-all duration-200 ${
                      portion === p.size
                        ? 'border-[#E85D04] bg-[#E85D04]/10 text-[#FDF0E0]'
                        : 'border-[#5C2800] bg-[#3D1800]/50 text-[#C5A882] hover:border-[#7A3800]'
                    }`}
                  >
                    <span className="text-lg font-bold font-display">{p.size}</span>
                    <span className="text-xs mt-0.5">{formatPrice(p.price)}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Protein add-ons – rice only */}
          {item.category === 'rice' && (
            <div>
              <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-3">
                Add Proteins{' '}
                <span className="text-[#5C2800] normal-case font-normal">(optional)</span>
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PROTEINS.map((protein) => {
                  const isSelected = selectedProteins.some((p) => p.id === protein.id);
                  return (
                    <button
                      key={protein.id}
                      onClick={() => toggleProtein(protein.id)}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl border transition-all duration-200 ${
                        isSelected
                          ? 'border-[#E85D04] bg-[#E85D04]/10 text-[#FDF0E0]'
                          : 'border-[#5C2800] bg-[#3D1800]/50 text-[#C5A882] hover:border-[#7A3800]'
                      }`}
                    >
                      <span className="text-sm">{protein.name}</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs">{formatPrice(protein.price)}</span>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-[#E85D04] flex items-center justify-center flex-shrink-0">
                            <Check className="w-2.5 h-2.5 text-white" />
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity */}
          <div>
            <p className="text-[#C5A882] text-xs font-semibold uppercase tracking-widest mb-3">
              Quantity
              {isExtra && item.minQuantity && item.minQuantity > 1 && (
                <span className="text-[#E85D04] normal-case font-normal ml-1">
                  (min. {item.minQuantity} wraps)
                </span>
              )}
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setQuantity((q) => Math.max(minQty, q - 1))}
                disabled={quantity <= minQty}
                className="w-10 h-10 rounded-full border border-[#5C2800] bg-[#3D1800] flex items-center justify-center text-[#FDF0E0] hover:border-[#E85D04] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="font-display text-2xl font-semibold text-[#FDF0E0] w-8 text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="w-10 h-10 rounded-full border border-[#5C2800] bg-[#3D1800] flex items-center justify-center text-[#FDF0E0] hover:border-[#E85D04] transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer with total + CTA */}
        <div className="px-5 py-4 border-t border-[#5C2800]/60 bg-[#2D1200] flex-shrink-0">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-[#C5A882] text-xs">Total</p>
              <p className="font-display text-[#FDF0E0] text-2xl font-semibold">
                {formatPrice(total)}
              </p>
            </div>
            <button
              onClick={handleAdd}
              className="bg-[#E85D04] hover:bg-[#FF7225] text-white font-semibold px-6 py-3 rounded-2xl transition-all duration-200 active:scale-95 shadow-lg shadow-[#E85D04]/20"
            >
              Add to Order
            </button>
          </div>
          {selectedProteins.length > 0 && (
            <p className="text-[#C5A882] text-xs text-center">
              {item.category === 'rice' ? `Base: ${formatPrice(getBasePrice())}` : ''} + Proteins:{' '}
              {formatPrice(proteinsTotal)}
            </p>
          )}
        </div>
      </div>
    </>
  );
}
