export const formatPrice = (price: number): string =>
  `₦${price.toLocaleString('en-NG')}`;

export const generateOrderId = (): string => {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const rand = Array.from({ length: 6 }, () =>
    chars[Math.floor(Math.random() * chars.length)]
  ).join('');
  return `TP-${rand}`;
};
