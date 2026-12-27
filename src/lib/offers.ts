export const FIRST_ORDER_OFFER_MIN_SUBTOTAL = 1999;
export const FIRST_ORDER_OFFER_DISCOUNT = 50;

export function getFirstOrderOfferStatus(subtotal: number) {
  const eligible = subtotal >= FIRST_ORDER_OFFER_MIN_SUBTOTAL;
  const remaining = Math.max(0, FIRST_ORDER_OFFER_MIN_SUBTOTAL - subtotal);
  const progressPercent = Math.min(
    100,
    Math.round((subtotal / FIRST_ORDER_OFFER_MIN_SUBTOTAL) * 100)
  );

  return {
    eligible,
    remaining,
    progressPercent,
    minSubtotal: FIRST_ORDER_OFFER_MIN_SUBTOTAL,
    discount: FIRST_ORDER_OFFER_DISCOUNT,
  };
}
