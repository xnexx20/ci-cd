function calculateCartTotal(items, discountPercent = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const clampedDiscount = Math.max(0, Math.min(100, discountPercent));
  const total = subtotal * (1 - clampedDiscount / 100);
  return Number(total.toFixed(2));
}

module.exports = { calculateCartTotal };
