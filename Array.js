// 1 .  Array Concatenation
// Combine two or more arrays using the concat() method. It returns new array containing joined arrays elements

// Creating an Array and Initializing with Values
let a = ["HTML", "CSS", "JS", "React"];
let b = ["Node.js", "Expess.js"];

// Concatenate both arrays
let concateArray = a.concat(b);

console.log("Concatenated Array: ", concateArray);


// 2 . convert to string
// Conversion of an Array to String
// We have a builtin method toString() to converts an array to a string.

// Creating an Array and Initializing with Values
let ab = ["HTML", "CSS", "JS"];

// Convert array ot String
console.log(ab.toString());

// 3. JavaScript Array join() Method
//This join() method creates and returns a new string by concatenating all elements of an array. It uses a specified separator between each element in the resulting string.

let joined= ["HTML", "CSS", "JS", "React"];

const  joins = joined.join('-');
console.log(joins)
 
// 4.JavaScript Array delete Operator
// The delete operator is used to delete the given value which can be an object, array, or anything.

  let arr = {
    name : "vicky",
    ages : 21,
    tech : coding 
}

console.log(delete arr.ages)

// 5. JavaScript Array.splice() Method
// The splice() method is used to Insert and Remove elements in between the Array

let splices = [20, 30, 40, 50];
splices.splice(1, 3);
splices.splice(1, 0, 3, 4, 5);
console.log(splices);


// 6.  JavaScript Array.slice() Method
//The slice() method returns a new array containing a portion of the original array, based on the start and end index provided as arguments

const slices = [1, 2, 3, 4, 5];
const res = slices.slice(1, 4);
console.log(res); 
console.log(a)

// The slice() method creates a new array by extracting elements from index 1 to 3 (exclusive of 4) from the original array.
// The original array remains unchanged, and the result is [2, 3, 4].


// 7 . JavaScript Array values() method
// The values() method returns a new Array Iterator object that contains the values for each index in the array.

const ace = ["Apple", "Banana", "Cherry"];
const result = ace.values();

for (const value of result) {
    console.log(value);
}

//The values() method returns an iterator object that allows iterating over the values of the 'a' array.
// The for...of loop is used to iterate over the iterator and log each fruit ("Apple", "Banana", "Cherry") to the console.