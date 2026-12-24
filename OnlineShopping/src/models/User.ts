// Abstract Class demonstrating Abstraction and Access Specifiers
export abstract class User {
  public userId: number;       // accessible everywhere
  protected name: string;      // accessible within this class and subclasses
  private email: string;       // accessible only within User class

  constructor(userId: number, name: string, email: string) {
    this.userId = userId;
    this.name = name;
    this.email = email;
  }

  // Public getter to safely expose private email
  public getEmail(): string {
    return this.email;
  }

  // Concrete method shared by all subclasses
  public login(): void {
    console.log(`[LOGIN] ${this.name} (${this.email}) logged in successfully.`);
  }

  // Abstract method: child classes MUST implement this
  public abstract displayRole(): void;
}