import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {
  private productStorage: Storage<Product>;

  constructor(
    userId: number,
    name: string,
    email: string,
    productStorage: Storage<Product>
  ) {
    super(userId, name, email);
    this.productStorage = productStorage;
  }

  public displayRole(): void {
    // Accessing protected property `name` from parent class User
    console.log(`[ROLE] ${this.name} is an ADMIN (Manages products and store inventory).`);
  }

  public addProduct(product: Product): void {
    this.productStorage.addItem(product);
    console.log(`[ADMIN] Added product: ${product.getProductName()} (₹${product.getPrice()})`);
  }

  public updateProduct(productId: number, newName: string, newPrice: number): void {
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

  public deleteProduct(productId: number): void {
    const removed = this.productStorage.removeItem(
      (p) => p.getProductId() === productId
    );
    if (removed) {
      console.log(`[ADMIN] Deleted product ID ${productId}.`);
    } else {
      console.log(`[ADMIN] Product ID ${productId} not found for deletion.`);
    }
  }
}