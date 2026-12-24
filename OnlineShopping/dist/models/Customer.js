"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email) {
        super(userId, name, email);
    }
    displayRole() {
        console.log(`[ROLE] ${this.name} is a CUSTOMER (Can browse products and place orders).`);
    }
    viewProducts(products) {
        console.log(`\n[PRODUCTS] Available products for ${this.name}:`);
        if (products.length === 0) {
            console.log("  No products available right now.");
            return;
        }
        products.forEach((product) => product.displayProduct());
    }
    // Method Overloading Implementation
    placeOrder(productName, quantity = 1, couponCode) {
        const orderId = ShoppingUtils_1.ShoppingUtils.generateOrderId();
        // Sample base price lookup (default ₹1000 if called directly without price)
        const unitPrice = 1000;
        const totalAmount = ShoppingUtils_1.ShoppingUtils.calculateTotal(unitPrice, quantity, couponCode);
        const order = {
            orderId,
            customerName: this.name,
            productName,
            quantity,
            couponCode,
            totalAmount,
        };
        if (couponCode) {
            const discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(unitPrice * quantity, couponCode);
            console.log(`[ORDER] ${orderId} | Customer: ${this.name} | Item: ${productName} | Qty: ${quantity} | Coupon: ${couponCode} (-₹${discount}) | Total: ₹${totalAmount}`);
        }
        else if (quantity > 1) {
            console.log(`[ORDER] ${orderId} | Customer: ${this.name} | Item: ${productName} | Qty: ${quantity} | Total: ₹${totalAmount}`);
        }
        else {
            console.log(`[ORDER] ${orderId} | Customer: ${this.name} | Item: ${productName} | Qty: 1 | Total: ₹${totalAmount}`);
        }
        return order;
    }
}
exports.Customer = Customer;
