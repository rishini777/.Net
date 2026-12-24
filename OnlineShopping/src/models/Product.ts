// Encapsulation: private fields with public getters/setters and validation
export class Product {
  private productId: number;
  private productName: string;
  private price: number;

  constructor(productId: number, productName: string, price: number) {
    this.productId = productId;
    this.productName = productName;
    if (price < 0) {
      throw new Error("Product price cannot be negative.");
    }
    this.price = price;
  }

  public getProductId(): number {
    return this.productId;
  }

  public setProductId(id: number): void {
    this.productId = id;
  }

  public getProductName(): string {
    return this.productName;
  }

  public setProductName(name: string): void {
    if (!name.trim()) {
      throw new Error("Product name cannot be empty.");
    }
    this.productName = name;
  }

  public getPrice(): number {
    return this.price;
  }

  public setPrice(newPrice: number): void {
    if (newPrice < 0) {
      throw new Error(`Invalid price (${newPrice}): Product price cannot be negative.`);
    }
    this.price = newPrice;
  }

  public displayProduct(): void {
    console.log(
      `  ID: ${this.productId} | Name: ${this.productName} | Price: ₹${this.price}`
    );
  }
}