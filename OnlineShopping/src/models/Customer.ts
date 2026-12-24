import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
  orderId: string;
  customerName: string;
  productName: string;
  quantity: number;
  couponCode?: string;
  totalAmount: number;
}

export class Customer extends User {
  constructor(userId: number, name: string, email: string) {
    super(userId, name, email);
  }

  public displayRole(): void {
    console.log(`[ROLE] ${this.name} is a CUSTOMER (Can browse products and place orders).`);
  }

  public viewProducts(products: Product[]): void {
    console.log(`\n[PRODUCTS] Available products for ${this.name}:`);
    if (products.length === 0) {
      console.log("  No products available right now.");
      return;
    }
    products.forEach((product) => product.displayProduct());
  }

  // Method Overloading Signatures
  public placeOrder(productName: string): Order;
  public placeOrder(productName: string, quantity: number): Order;
  public placeOrder(productName: string, quantity: number, couponCode: string): Order;

  // Method Overloading Implementation
  public placeOrder(
    productName: string,
    quantity: number = 1,
    couponCode?: string
  ): Order {
    const orderId = ShoppingUtils.generateOrderId();
    // Sample base price lookup (default ₹1000 if called directly without price)
    const unitPrice = 1000;
    const totalAmount = ShoppingUtils.calculateTotal(unitPrice, quantity, couponCode);

    const order: Order = {
      orderId,
      customerName: this.name,
      productName,
      quantity,
      couponCode,
      totalAmount,
    };

    if (couponCode) {
      const discount = ShoppingUtils.calculateDiscount(unitPrice * quantity, couponCode);
      console.log(
        `[ORDER] ${orderId} | Customer: ${this.name} | Item: ${productName} | Qty: ${quantity} | Coupon: ${couponCode} (-₹${discount}) | Total: ₹${totalAmount}`
      );
    } else if (quantity > 1) {
      console.log(
        `[ORDER] ${orderId} | Customer: ${this.name} | Item: ${productName} | Qty: ${quantity} | Total: ₹${totalAmount}`
      );
    } else {
      console.log(
        `[ORDER] ${orderId} | Customer: ${this.name} | Item: ${productName} | Qty: 1 | Total: ₹${totalAmount}`
      );
    }

    return order;
  }
}