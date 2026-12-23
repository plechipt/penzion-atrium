// 10000 -> "10 000 Kč", with spaces that never break onto a new line
export const formatPrice = (price) =>
  `${String(price).replace(/\B(?=(\d{3})+$)/g, "\u00a0")}\u00a0Kč`;
