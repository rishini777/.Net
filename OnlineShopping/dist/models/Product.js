"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
// Encapsulation: private fields with public getters/setters and validation
class Product {
    constructor(productId, productName, price) {
        this.productId = productId;
        this.productName = productName;
        if (price < 0) {
            throw new Error("Product price cannot be negative.");
        }
        this.price = price;
    }
    getProductId() {
        return this.productId;
    }
    setProductId(id) {
        this.productId = id;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(name) {
        if (!name.trim()) {
            throw new Error("Product name cannot be empty.");
        }
        this.productName = name;
    }
    getPrice() {
        return this.price;
    }
    setPrice(newPrice) {
        if (newPrice < 0) {
            throw new Error(`Invalid price (${newPrice}): Product price cannot be negative.`);
        }
        this.price = newPrice;
    }
    displayProduct() {
        console.log(`  ID: ${this.productId} | Name: ${this.productName} | Price: ₹${this.price}`);
    }
}
exports.Product = Product;
