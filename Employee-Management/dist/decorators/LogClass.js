"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogClass = LogClass;
// Class Decorator: Runs when the class is defined
function LogClass(constructor) {
    console.log(`[CLASS DECORATOR] Class decorated: ${constructor.name}`);
}
