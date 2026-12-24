// Namespace for shopping utility functions
export namespace ShoppingUtils {
  let orderCounter = 1000;

  export function calculateDiscount(amount: number, couponCode?: string): number {
    if (!couponCode) return 0;

    const code = couponCode.toUpperCase();
    if (code === "SAVE10") return amount * 0.1;
    if (code === "FESTIVE20") return amount * 0.2;
    return 0;
  }

  export function calculateTotal(
    unitPrice: number,
    quantity: number,
    couponCode?: string
  ): number {
    const subtotal = unitPrice * quantity;
    const discount = calculateDiscount(subtotal, couponCode);
    return subtotal - discount;
  }

  export function generateOrderId(): string {
    orderCounter += 1;
    return `ORD-${orderCounter}`;
  }
}