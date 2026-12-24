"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
// Namespace for shopping utility functions
var ShoppingUtils;
(function (ShoppingUtils) {
    let orderCounter = 1000;
    function calculateDiscount(amount, couponCode) {
        if (!couponCode)
            return 0;
        const code = couponCode.toUpperCase();
        if (code === "SAVE10")
            return amount * 0.1;
        if (code === "FESTIVE20")
            return amount * 0.2;
        return 0;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(unitPrice, quantity, couponCode) {
        const subtotal = unitPrice * quantity;
        const discount = calculateDiscount(subtotal, couponCode);
        return subtotal - discount;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        orderCounter += 1;
        return `ORD-${orderCounter}`;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
