// Method Decorator: Logs the method name and execution
export function LogMethod(
  _target: Object,
  propertyKey: string,
  descriptor: PropertyDescriptor
): PropertyDescriptor {
  const originalMethod = descriptor.value;

  descriptor.value = function (...args: unknown[]) {
    console.log(`[METHOD DECORATOR] Executing method: ${propertyKey}()`);
    return originalMethod.apply(this, args);
  };

  return descriptor;
}