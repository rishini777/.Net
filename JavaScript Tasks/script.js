
/*
    STUDENT INFORMATION MANAGEMENT APPLICATION
    JavaScript Fundamentals Practical
*/

// ==================================================
// 1. JAVASCRIPT INTRODUCTION AND TOKENS
// ==================================================

console.log("===== JAVASCRIPT TOKENS =====");

// Identifiers: Names given to variables
let studentName = "Rishini";
let studentAge = 21;

// Keywords: var, let, const are JavaScript keywords
const collegeName = "Seshadri Rao Gudlavalleru Engineering College";

// Literals: 21, "Rishini", true
let marks = 95;
let isStudent = true;

// Operators: +, -, *, /, =
let totalMarks = 90 + 5;

// Separators: (), {}, [], ;, ,
let subjects = ["HTML", "CSS", "JavaScript"];

// Comments are used to explain code
// This is a single-line comment.

/*
   This is a
   multi-line comment.
*/

console.log("Student Name:", studentName);
console.log("Age:", studentAge);
console.log("College:", collegeName);
console.log("Marks:", totalMarks);
console.log("Subjects:", subjects);


// ==================================================
// 2. VARIABLES: VAR, LET AND CONST
// ==================================================

console.log("\n===== VARIABLES =====");

// VAR: Can be redeclared and reassigned
var course = "HTML";
console.log("Original Course:", course);

var course = "CSS";
console.log("Redeclared Course:", course);

course = "JavaScript";
console.log("Reassigned Course:", course);


// LET: Cannot be redeclared in the same scope,
// but can be reassigned.

let city = "Gudlavalleru";
console.log("Original City:", city);

city = "Vijayawada";
console.log("Reassigned City:", city);


// CONST: Cannot be redeclared or reassigned.

const college = "SRGEC";
console.log("College:", college);

// Note: Reassigning a const variable causes an error.
// Example: college = "Other College";


// ==================================================
// 3. HOISTING
// ==================================================

console.log("\n===== HOISTING =====");

// VAR HOISTING
// Variable declaration is hoisted.
// Its initial value is undefined.

console.log("Var before declaration:", student);

var student = "Rishini";

console.log("Var after declaration:", student);


// LET HOISTING
// let is hoisted but cannot be accessed
// before its declaration (Temporal Dead Zone).

try {
    console.log(letStudent);
} catch (error) {
    console.log("Let before declaration:", error.name);
}

let letStudent = "Anu";

console.log("Let after declaration:", letStudent);


// CONST HOISTING
// const also has a Temporal Dead Zone.

try {
    console.log(constStudent);
} catch (error) {
    console.log("Const before declaration:", error.name);
}

const constStudent = "Priya";

console.log("Const after declaration:", constStudent);


// ==================================================
// 4. JAVASCRIPT DATA TYPES
// ==================================================

console.log("\n===== DATA TYPES =====");

let numberValue = 100;
let stringValue = "JavaScript";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("studentID");

let objectValue = {
    name: "Rishini",
    age: 21,
    department: "CSE"
};

// Display values and their types

console.log("Number:", numberValue, typeof numberValue);
console.log("String:", stringValue, typeof stringValue);
console.log("Boolean:", booleanValue, typeof booleanValue);
console.log("Undefined:", undefinedValue, typeof undefinedValue);
console.log("Null:", nullValue, typeof nullValue);
console.log("BigInt:", bigIntValue, typeof bigIntValue);
console.log("Symbol:", symbolValue, typeof symbolValue);
console.log("Object:", objectValue, typeof objectValue);

// Note: typeof null returns "object".
// This is a historical JavaScript behavior.


// ==================================================
// 5. ARRAYS AND BUILT-IN FUNCTIONS
// ==================================================

console.log("\n===== ARRAY METHODS =====");

// Creating an array with 10 student names

let students = [
    "Rishini",
    "Anu",
    "Priya",
    "Kiran",
    "Rahul",
    "Sneha",
    "Arjun",
    "Divya",
    "Manoj",
    "Keerthi"
];

console.log("Original Array:", students);


// 1. push() - Adds an element at the end

students.push("Sravya");
console.log("After push():", students);


// 2. pop() - Removes the last element

students.pop();
console.log("After pop():", students);


// 3. shift() - Removes the first element

students.shift();
console.log("After shift():", students);


// 4. unshift() - Adds an element at the beginning

students.unshift("Rishini");
console.log("After unshift():", students);


// 5. slice() - Returns selected elements
// Original array remains unchanged

let selectedStudents = students.slice(1, 4);
console.log("After slice():", selectedStudents);
console.log("Original Array:", students);


// 6. splice() - Adds or removes elements

let removedStudents = students.splice(2, 2);

console.log("Removed Elements:", removedStudents);
console.log("After splice():", students);


// 7. indexOf() - Finds the index of an element

console.log("Index of Kiran:", students.indexOf("Kiran"));


// 8. includes() - Checks whether an element exists

console.log("Includes Rahul:", students.includes("Rahul"));


// 9. join() - Converts array into a string

let studentString = students.join(", ");
console.log("After join():", studentString);


// 10. concat() - Combines two arrays

let moreStudents = ["Varun", "Sita"];

let combinedStudents = students.concat(moreStudents);
console.log("After concat():", combinedStudents);


// 11. reverse() - Reverses array elements

let reverseStudents = [...students].reverse();
console.log("After reverse():", reverseStudents);


// 12. sort() - Sorts elements alphabetically

let sortedStudents = [...students].sort();
console.log("After sort():", sortedStudents);


// 13. forEach() - Executes a function for each element

console.log("Using forEach():");

students.forEach(function(name) {
    console.log("Student:", name);
});


// 14. map() - Creates a new array by transforming elements

let studentUppercase = students.map(function(name) {
    return name.toUpperCase();
});

console.log("After map():", studentUppercase);


// 15. filter() - Returns elements satisfying a condition

let filteredStudents = students.filter(function(name) {
    return name.length > 5;
});

console.log("After filter():", filteredStudents);


// 16. find() - Returns the first matching element

let foundStudent = students.find(function(name) {
    return name.startsWith("P");
});

console.log("After find():", foundStudent);


// ==================================================
// 6. DISPLAY STUDENT INFORMATION IN HTML
// ==================================================

console.log("\n===== STUDENT INFORMATION =====");

let studentDetails = `
    <p><b>Name:</b> ${studentName}</p>
    <p><b>Age:</b> ${studentAge}</p>
    <p><b>College:</b> ${collegeName}</p>
    <p><b>Course:</b> ${course}</p>
    <p><b>Marks:</b> ${marks}</p>
`;

document.getElementById("studentDetails").innerHTML = studentDetails;

document.getElementById("studentNames").innerHTML =
    "<p>" + students.join(", ") + "</p>";

console.log("Application displayed successfully!");
