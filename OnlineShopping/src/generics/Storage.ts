// Generic Class to store Products, Customers, Orders, etc.
export class Storage<T> {
  private items: T[] = [];

  public addItem(item: T): void {
    this.items.push(item);
  }

  public getItem(index: number): T {
    if (index < 0 || index >= this.items.length) {
      throw new Error(`Index ${index} is out of bounds.`);
    }
    return this.items[index];
  }

  public getAllItems(): T[] {
    return [...this.items];
  }

  public removeItem(predicate: (item: T) => boolean): boolean {
    const index = this.items.findIndex(predicate);
    if (index === -1) {
      return false;
    }
    this.items.splice(index, 1);
    return true;
  }
}