export function formatMoney(amountCents: number) {
  /* if (amountCents < 0) {
     amountCents = amountCents * -1;
     return `-$${(amountCents / 100).toFixed(2)}`;
   }
   return `$${(amountCents / 100).toFixed(2)}`;
   */

  const isNegative = amountCents < 0; // true
  const absoluteCents = Math.abs(amountCents); // 999
  const formatted = (absoluteCents / 100).toFixed(2); // "9.99"
  return `${isNegative ? '-' : ''}$${formatted}`; // "-$9.99"
}