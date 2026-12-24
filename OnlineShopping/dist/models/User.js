"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.User = void 0;
// Abstract Class demonstrating Abstraction and Access Specifiers
class User {
    constructor(userId, name, email) {
        this.userId = userId;
        this.name = name;
        this.email = email;
    }
    // Public getter to safely expose private email
    getEmail() {
        return this.email;
    }
    // Concrete method shared by all subclasses
    login() {
        console.log(`[LOGIN] ${this.name} (${this.email}) logged in successfully.`);
    }
}
exports.User = User;
