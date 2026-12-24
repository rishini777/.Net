"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email, productStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }
    displayRole() {
        // Accessing protected property `name` from parent class User
        console.log(`[ROLE] ${this.name} is an ADMIN (Manages products and store inventory).`);
    }
    addProduct(product) {
        this.productStorage.addItem(product);
        console.log(`[ADMIN] Added product: ${product.getProductName()} (₹${product.getPrice()})`);
    }
    updateProduct(productId, newName, newPrice) {
        const product = this.productStorage
            .getAllItems()
            .find((p) => p.getProductId() === productId);
        if (!product) {
            console.log(`[ADMIN] Product ID ${productId} not found.`);
            return;
        }
        product.setProductName(newName);
        product.setPrice(newPrice);
        console.log(`[ADMIN] Updated product ID ${productId} -> ${newName} (₹${newPrice})`);
    }
    deleteProduct(productId) {
        const removed = this.productStorage.removeItem((p) => p.getProductId() === productId);
        if (removed) {
            console.log(`[ADMIN] Deleted product ID ${productId}.`);
        }
        else {
            console.log(`[ADMIN] Product ID ${productId} not found for deletion.`);
        }
    }
}
exports.Admin = Admin;
