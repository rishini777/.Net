import { Product } from "./models/Product";
import { Admin } from "./models/Admin";
import { Customer, Order } from "./models/Customer";
import { Storage } from "./generics/Storage";

console.log("=== Online Shopping Management System (TypeScript) ===\n");

// 1. Initialize Generic Storages
const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

// 2. Create Admin & Customer (Inheritance + Abstraction)
const admin = new Admin(1, "Anitha", "anitha.admin@shop.com", productStorage);
const customer = new Customer(101, "Rishini", "rishini@shop.com");
customerStorage.addItem(customer);

// Login & Display Roles
admin.login();
admin.displayRole();
customer.login();
customer.displayRole();

// 3. Admin Product Operations (Interface + Encapsulation)
console.log("\n--- Admin Managing Products ---");
admin.addProduct(new Product(1, "Laptop", 55000));
admin.addProduct(new Product(2, "Wireless Mouse", 1200));
admin.addProduct(new Product(3, "Mechanical Keyboard", 3500));

// Update a product
admin.updateProduct(2, "Gaming Mouse", 1500);

// Test Encapsulation Validation (Negative Price)
console.log("\n--- Encapsulation Price Validation ---");
try {
  const sampleProduct = productStorage.getItem(0);
  sampleProduct.setPrice(-500);
} catch (error) {
  if (error instanceof Error) {
    console.log(`[VALIDATION CAUGHT] ${error.message}`);
  }
}

// Delete a product
admin.deleteProduct(3);

// 4. Customer views products
customer.viewProducts(productStorage.getAllItems());

// 5. Method Overloading: placeOrder() in all 3 formats
console.log("\n--- Placing Orders (Method Overloading) ---");
const order1 = customer.placeOrder("Laptop");
const order2 = customer.placeOrder("Gaming Mouse", 2);
const order3 = customer.placeOrder("Headphones", 3, "SAVE10");

orderStorage.addItem(order1);
orderStorage.addItem(order2);
orderStorage.addItem(order3);

// 6. Display Generic Storage Summaries
console.log("\n--- Generic Storage Summary ---");
console.log(`Total Products Stored: ${productStorage.getAllItems().length}`);
console.log(`Total Customers Stored: ${customerStorage.getAllItems().length}`);
console.log(`Total Orders Stored: ${orderStorage.getAllItems().length}`);