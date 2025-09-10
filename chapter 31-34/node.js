// question # 1

// let currentDate = new Date();
// document.writeln(currentDate);


// question # 2

// let monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
// let now = new Date();
// let theMonth = now.getMonth();
// let nameOfMonth = monthNames[theMonth];
// document.writeln("Current month: " + nameOfMonth);


// question # 3

// let dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// let now = new Date();
// let theDay = now.getDay();
// let nameOfToday = dayNames[theDay];
// if (nameOfToday === "Sun" || nameOfToday === "Sat") {
//     document.writeln("It's Fun day");
// } else {
//     document.writeln("It's " + nameOfToday);
// }


// question # 4

// let today = new Date().getDay();
// if (today === 0 || today === 6) {
//     document.writeln("It's Fun day 🎉");
// } else {
//     document.writeln("It's a working day 😅");
// }


// question # 5

// let now = new Date();
// let theDate = now.getDate();
// if (theDate < 16) {
//     document.writeln("First fifteen days of the month");
// } else {
//     document.writeln("Last days of the month");
// }


// question # 6

// let now = new Date();
// let milliseconds = now.getTime();
// let minutes = milliseconds / (1000 * 60);
// document.writeln("Current Date: " + now + "<br>");
// document.writeln("Elapsed milliseconds since January 1, 1970: " + milliseconds + "<br>");
// document.writeln("Elapsed minutes since January 1, 1970: " + Math.floor(minutes));


// question # 7

// let hour = new Date().getHours();
// if (hour < 12) {
//     alert("It's AM");
// } else {
//     alert("It's PM");
// }


// question # 8

// let laterDate = new Date("December 31, 2020");
// document.writeln("Later date: " + laterDate);


// question # 9

// let ramadanDate = new Date("June 18, 2015");
// let now = new Date();
// let diff = now - ramadanDate;
// let daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));
// document.writeln(daysPassed + " days have passed since 1st Ramadan, 2015");


// question # 10

// let referenceDate = new Date("December 5, 2015");
// let beginningDate = new Date("January 1, 2015");
// let diff = referenceDate - beginningDate;
// let secondsPassed = Math.floor(diff / 1000);
// document.writeln("On reference date " + referenceDate + ",<br>" + secondsPassed + " seconds had passed since beginning of 2015");


// question # 11

// let currentDate = new Date();
// let oneHourAgo = new Date(currentDate.getTime() - (1000 * 60 * 60));
// document.writeln("Current date: " + currentDate + "<br>");
// document.writeln("1 hour ago, it was " + oneHourAgo);


// question # 12

// let currentDate = new Date();
// let hundredYearsAgo = new Date(currentDate.getFullYear() - 100, currentDate.getMonth(), currentDate.getDate());
// document.writeln("Current date: " + currentDate + "<br>");
// document.writeln("100 years back, it was " + hundredYearsAgo);


// question # 13

// let userAge = prompt("Enter your age:");
// let currentYear = new Date().getFullYear();
// let birthYear = currentYear - userAge;
// document.writeln("Your age is: " + userAge + "<br>");
// document.writeln("Your birth year is: " + birthYear);


// question # 14

// let customerName = "ABC Customer";
// let currentMonth = "February";
// let numberOfUnits = 410;
// let chargesPerUnit = 16;
// let netAmountPayable = numberOfUnits * chargesPerUnit;
// let latePaymentSurcharge = 350;
// let grossAmountPayable = netAmountPayable + latePaymentSurcharge;
// document.writeln("<h1>K-Electric Bill</h1><br>");
// document.writeln("Customer Name: <b>" + customerName + "</b><br>");
// document.writeln("Month: <b>" + currentMonth + "</b><br>");
// document.writeln("Number of units: <b>" + numberOfUnits + "</b><br>");
// document.writeln("Charges per unit: <b>" + chargesPerUnit + "</b><br><br>");
// document.writeln("Net Amount Payable (within Due Date): <b>" + netAmountPayable.toFixed(2) + "</b><br>");
// document.writeln("Late Payment Surcharge: <b>" + latePaymentSurcharge.toFixed(2) + "</b><br>");
// document.writeln("Gross Amount Payable (after Due Date): <b>" + grossAmountPayable.toFixed(2) + "</b><br>");
