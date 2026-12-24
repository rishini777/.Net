// Class Decorator: Runs when the class is defined
export function LogClass(constructor: Function): void {
  console.log(`[CLASS DECORATOR] Class decorated: ${constructor.name}`);
}