//  question # 1

// let firstName = prompt("Enter your first name:");
// let lastName = prompt("Enter your last name:");
// let fullName = firstName + " " + lastName;
// alert("Hello, " + fullName + "! Welcome.");


//  question # 2

// let mobileModel = prompt("Enter your favorite mobile phone model:");
// let inputLength = mobileModel.length;
// document.writeln("My favorite mobile phone is: " + mobileModel + "<br>");
// document.writeln("Length of input: " + inputLength);


//  question # 3

// let word = "Pakistani";
// let index = word.indexOf("n");
// document.writeln("Strings: " + word + "<br>");
// document.writeln("Index of 'n': " + index);


//  question # 4

// let word = "Hello World";
// let lastIndex = word.lastIndexOf("l");
// document.writeln("String: " + word + "<br>");
// document.writeln("Last index of 'l': " + lastIndex);


//  question # 5

// let word = "Pakistani";
// let charAt3 = word.charAt(3);
// document.writeln("Word: " + word + "<br>");
// document.writeln("Character at index 3 : " + charAt3);


//  question # 6

// let firstName = prompt("Enter your first name:");
// let lastName = prompt("Enter your last name:");
// let fullName = firstName.concat(" ", lastName);
// alert("Hello, " + fullName + "! Welcome.");


//  question # 7

// let city = "Hyderabad";
// let newCity = city.replace("Hyder", "Islam");
// document.writeln("Original word: " + city + "<br>");
// document.writeln("After replacement: " + newCity);


//  question # 8

// let message = "Ali and Sami are best friends. They play cricket and football together.";
// let newMessage = message.replace(/and/g, "&");
// document.writeln("Original message: " + message + "<br>");
// document.writeln("After replacement: " + newMessage);


//  question # 9

// let str = "472";
// let num = Number(str);
// document.writeln("Value: " + str + "<br>");
// document.writeln("Type: " + typeof str + "<br>");
// document.writeln("Value: " + num + "<br>");
// document.writeln("Type: " + typeof num + "<br>");


//  question # 10

// let userInput = prompt("Enter a string:");
// let upperCaseInput = userInput.toUpperCase();
// document.writeln("User input: " + userInput + "<br>");
// document.writeln("Upper case: " + upperCaseInput);


//  question # 11

// let userInput = prompt("Enter a string:");
// let titleCaseInput = userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
// document.writeln("User input: " + userInput + "<br>");
// document.writeln("Title case: " + titleCaseInput);


//  question # 12

// let num = 35.36;
// let str = num.toString().replace(".", "");
// document.writeln("Number: " + num + "<br>");
// document.writeln("Result: " + str);


//  question # 13

// let username = prompt("Enter a username:");
// let isValid = true;
// let invalidChars = ["@", ".", ",", "!"];
// for (let i = 0; i < username.length; i++) {
//     if (invalidChars.includes(username[i])) {
//         isValid = false;
//         break;
//     }
// }
// if (isValid) {
//     alert("Username is valid.");
// }
// else {
//     alert("Please enter a valid username without special characters (@, ., ,, !).");
// }


//  question # 14

// let A = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// let found = false;
// for (let i = 0; i < A.length; i++) {
//     if (A[i] === userInput) {
//         document.writeln(userInput + " is available at index " + i + " in our bakery.");
//         found = true;
//         break;
//     }
// }
// if (!found) {
//     document.writeln("We are sorry. " + userInput + " is not available in our bakery.");
// }


//  question # 15

// let password = prompt("Enter a password:");
// let isValid = true;
// if (password.length < 6) {
//     isValid = false;
// }
// else if (!isNaN(password.charAt(0))) {
//     isValid = false;
// }
// else {
//     let hasAlphabet = false;
//     let hasNumber = false;
//     for (let i = 0; i < password.length; i++) {
//         let char = password.charAt(i);
//         if ((char >= 'A' && char <= 'Z') || (char >= 'a' && char <= 'z')) {
//             hasAlphabet = true;
//         }
//         else if (!isNaN(char)) {
//             hasNumber = true;
//         }
//     }
//     if (!(hasAlphabet && hasNumber)) {
//         isValid = false;
//     }
// }

// if (isValid) {
//     alert("Password is valid.");
// }
// else {
//     alert("Invalid password. Password must be at least 6 characters long, not start with a number, and contain both alphabets and numbers.");
// }


//  question # 16

// let university = "University of Karachi";
// let chars = university.split("");
// for (let i = 0; i < chars.length; i++) {
//     document.writeln(chars[i] + "<br>");
// }


//  question # 17

// let userInput = prompt("Enter a string:");
// let lastChar = userInput.charAt(userInput.length - 1);
// document.writeln("User input: " + userInput + "<br>");
// document.writeln("Last character of input: " + lastChar);

//  question # 18

// let str = "The quick brown fox jumps over the lazy dog";
// let count = (str.toLowerCase().match(/the/g) || []).length;
// document.writeln("Text: " + str + "<br>");
// document.writeln("There are " + count + " occurrence(s) of the word 'the'.");

