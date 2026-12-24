"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogMethod = LogMethod;
// Method Decorator: Logs the method name and execution
function LogMethod(_target, propertyKey, descriptor) {
    const originalMethod = descriptor.value;
    descriptor.value = function (...args) {
        console.log(`[METHOD DECORATOR] Executing method: ${propertyKey}()`);
        return originalMethod.apply(this, args);
    };
    return descriptor;
}
