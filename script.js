// JS Assignment 05
// Math Object

// 1. Write a program to find the square root of 64 using the Math object.
let squareRoot = Math.sqrt(64);
console.log(squareRoot);    


// 2. Write a program that prints the value of PI using the Math object.
let piValue = Math.PI;
console.log(piValue);

// 3. Find the absolute value of -25.
let absoluteValue = Math.abs(-25);
console.log(absoluteValue);


// 4. Generate a random number between 1 and 10.
let randomNumber = Math.floor(Math.random() * 10) + 1;
console.log(randomNumber);


// 5. Write a function that takes a decimal number and returns:
// - Rounded value
// - Floor value
// - Ceil value

function getMathValues(decimalNumber) {
    let roundedValue = Math.round(decimalNumber);
    let floorValue = Math.floor(decimalNumber);
    let ceilValue = Math.ceil(decimalNumber);

    console.log("Rounded value:", roundedValue);
    console.log("Floor value:", floorValue);
    console.log("Ceil value:", ceilValue);
}

getMathValues(7.5);

// 6. Write a program to generate a random OTP of 4 digits.

function generateOTP() {
    let otp = Math.floor(1000 + Math.random() * 9000); // Generates a 4-digit number between 1000 and 9999
    console.log("Your OTP is:", otp);
}

generateOTP(); // Output: Random 4-digit OTP (e.g., 5471)
