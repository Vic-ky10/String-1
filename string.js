//1. Create using Constructor
// The new String() constructor creates a string object instead of a primitive string. 
// It is generally not recommended because it can cause unexpected behavior in comparisons

let s = new String('abcd');
console.log(s);

// "abcd"


// Template Literals (String Interpolation)
// You can create strings using Template Literals. 
// Template literals allow you to embed expressions within backticks (`) for dynamic string creation, making it more readable and versatile.

let s1 = 'gfg';
let s2 = `You are learning from ${s1}`;
​
console.log(s2);

//   3.Multiline Strings (ES6 and later)
// You can create a multiline string using backticks () with template literals.
//  The backticks allows you to span the string across multiple lines, preserving the line breaks within the string.

let abc = `
    This is a
    multiline
    string`;
​
console.log(abc);


// 4. Escape Characters

// We can use escape characters in string to add single quotes, dual quotes, and backslash.

// \' - Inserts a single quote
// \" - Inserts a double quote 
// \ - Inserts a backslash



const ss1 = "\'GfG\' is a learning portal";
const ss2 = "\"GfG\" is a learning portal";
const ss3 = "\\GfG\\ is a learning portal";
​
console.log(ss1);
console.log(ss2);
console.log(ss3);


// 5. Find Substring of a String

// We can extract a portion of a string using the substring() method.

let substring1 = 'JavaScript Tutorial';
let substring2 = s1.substring(0, 10);
​
console.log(substring2);


// 6.  String Search in JavaScript

// Find the first index of a substring within a string using indexOf() method.

let str1 = 'def abc abc';
let i = str1.indexOf('abc');
​
console.log(i);