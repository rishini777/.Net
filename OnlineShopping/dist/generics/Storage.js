"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Storage = void 0;
// Generic Class to store Products, Customers, Orders, etc.
class Storage {
    constructor() {
        this.items = [];
    }
    addItem(item) {
        this.items.push(item);
    }
    getItem(index) {
        if (index < 0 || index >= this.items.length) {
            throw new Error(`Index ${index} is out of bounds.`);
        }
        return this.items[index];
    }
    getAllItems() {
        return [...this.items];
    }
    removeItem(predicate) {
        const index = this.items.findIndex(predicate);
        if (index === -1) {
            return false;
        }
        this.items.splice(index, 1);
        return true;
    }
}
exports.Storage = Storage;
