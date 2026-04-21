// let a = 10;
// let b = "20";
// console.log("The output of addition ", a + b);

// Second Rule
// let a = 10;
// let b = 10;
// console.log("The output of addition " + a + b);
// console.log("The output of addtion is " + (a + b));
// console.log(a + b + " The output of the addition");

// Third Rule

// console.log("10" - 20);
// console.log("2" * 2 + 2);

// Swipping of two numbers

// First Way
// let a = 10;
// let b = 20;
// console.log("a and b ", a, b);
// let c = a;
// a = b;
// b = c;

// console.log("After Swipping a and b", a, b);

// Second Way

// let a = 10;
// let b = 20;
// [a, b] = [b, a];
// console.log("After Swipping a and b", a, b);

// Third Way

// let a = 10;
// let b = 20;
// a = a + b;
// b = a - b;
// a = a - b;
// console.log("After Swipping a and b are", a, b);

// let a = "10";
// let b = ++a;
// console.log(a);

// Question 1

// let a = 11;
// let b = 22;
// let c = a + b + a++ + b++ + ++a + ++b;
// console.log("a is", a);
// console.log("b is", b);
// console.log("C is", c);

// Trunc
// console.log(Math.trunc(4.88));

// Math.random()
// Create 4 digit OTP
// console.log(Math.trunc(Math.random() * 9000) + 1000);

//  Fixed Number
// let num = 3.1456789;
// console.log(num.toFixed(2));

// let r = 5;
// console.log("The circuference of circle is ", Math.trunc(2 * Math.PI * r));

// Generate Four Digit OTP

console.log(Math.trunc(Math.random() * 9000) + 1000);
