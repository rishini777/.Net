// Property Decorator: Tracks required properties per instance using WeakMap
const storage = new WeakMap<Object, Record<string, unknown>>();

export function Required(target: Object, propertyKey: string): void {
  const getter = function (this: Object) {
    return storage.get(this)?.[propertyKey];
  };

  const setter = function (this: Object, newValue: unknown) {
    let instanceData = storage.get(this);
    if (!instanceData) {
      instanceData = {};
      storage.set(this, instanceData);
    }

    const isEmptyString = typeof newValue === "string" && newValue.trim() === "";
    const isMissing = newValue === undefined || newValue === null || isEmptyString;

    if (isMissing) {
      console.log(
        `[VALIDATION ERROR] Property "${propertyKey}" on ${target.constructor.name} is required and cannot be empty!`
      );
    } else {
      console.log(
        `[VALIDATION OK] Property "${propertyKey}" set to: ${String(newValue)}`
      );
    }

    instanceData[propertyKey] = newValue;
  };

  Object.defineProperty(target, propertyKey, {
    get: getter,
    set: setter,
    enumerable: true,
    configurable: true,
  });
}