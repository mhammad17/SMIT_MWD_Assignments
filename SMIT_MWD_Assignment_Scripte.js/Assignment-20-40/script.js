// chapters 21-25

// Q1
// let firstName = prompt("Enter your first name");
// let lastName = prompt("Enter your last name");
// let fullName = firstName + lastName;

// console.log("Your Full Name" + fullName);
// Q2

// let userInputMobileModel=prompt("Enter your favorite mobile phone");

// console.log(userInputMobileModel.length);

// Q3

// let yourCountryName="Pakistan";

// console.log( yourCountryName.indexOf("n") );

// Q4

// let helloWorld="Hello World";

// console.log(helloWorld.charAt(9));

// Q5

// console.log(yourCountryName.charAt(3));

// Q6

// let firstName = prompt("Enter your first name");
// let lastName = prompt("Enter your last name");
// let fullName = firstName + lastName;

// console.log("Your Full Name" + fullName);

// Q7

// let cityName = "Hyderabad";
// console.log(cityName);

// let replace = cityName.replace("Hyderabad","Islamabad");

// console.log(replace);

// Q8

// let statment = "Ali and sami are best freinds.They play cricket and football together";
// console.log(statment);
// let result = statment.replaceAll("and", "&");
// console.log(result);

// Q9

// let value = "472";
// console.log("Value" + " " + value + " " + "Type" + " " + typeof value);

// let valuenum = parseInt(value);
// console.log("Value" + " " + valuenum + " " + "Type" + " " + typeof valuenum);

// Q10

// let userInput = prompt("Enter your name");
// console.log(userInput);

// console.log(userInput.toUpperCase());

// Q11

// let yourFatherName = prompt("Your father name");
// let capitalFirstLetter = yourFatherName.charAt(0).toUpperCase() + yourFatherName.slice(1);

// console.log(capitalFirstLetter);

// Q12
// let num = 35.36;
// console.log(num);
// let str = parseFloat(num.toString().replace(".", ""));
// console.log(str);

// Q13

// let userName = prompt("Enter your name");
// console.log(userName);
// if (userName.includes("@") || userName.includes(".") || userName.includes(",") || userName.includes("!")) {
//     alert("Please enter a valid username");
// }else {
//     console.log("Valid username");
// }

// Q14

// let A = ["cake", "apple pie", "cookie", "chips", "patties"];
// let userInput2 = prompt("Welcome to ABC Bakery. What do you want to order sir/ma'am?");
// let lowerCaseInput = userInput2.toLowerCase();
// console.log(lowerCaseInput);
// if (lowerCaseInput === "cake") {
//     console.log("cake is available at index 0 in our bakery");
// } else if (lowerCaseInput === "apple pie") {
//     console.log("apple pie is available at index 1 in our bakery");
// } else if (lowerCaseInput === "cookie") {
//     console.log("cookie is available at index 2 in our bakery");
// } else if (lowerCaseInput === "chips") {
//     console.log("chips is available at index 3 in our bakery");
// } else if (lowerCaseInput === "patties") {
//     console.log("patties is available at index 4 in our bakery");
// } else {
//     console.log("We are sorry. " + lowerCaseInput + " is not available in our bakery");
// }


// Q15

// let smallLetter = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'];


// let capitalLetter = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', ('Y'), ('Z')];

// let number = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

// let specialChar = ['!', '@', '#$', '%^&*(),.?":{}|<>'];

// let password = smallLetter[Math.floor(Math.random() * smallLetter.length)] + capitalLetter[Math.floor(Math.random() * capitalLetter.length)] + number[Math.floor(Math.random() * number.length)] + specialChar[Math.floor(Math.random() * specialChar.length)] + smallLetter[Math.floor(Math.random() * smallLetter.length)] + capitalLetter[Math.floor(Math.random() * capitalLetter.length)] + number[Math.floor(Math.random() * number.length)] + specialChar[Math.floor(Math.random() * specialChar.length)];


// console.log("Random Password: " + password);


// Q16

// let strcity = prompt("Enter your city name");
// console.log(strcity);

// let converted= strcity.split(" ");
// console.log(converted);

// Q17

// let university = prompt("Enter your university name");
// let universityArray = university.split("");
// console.log(universityArray);

// console.log(universityArray.pop());


// chapters 26-30

// Q1

// A
// let userInput = prompt("Enter a positive integer");

// console.log("Number", + " " + userInput);
// B
// let roundOff = Math.round(userInput);

// console.log("Round off value: " + " " + roundOff);

// C
// let floorValue = Math.floor(userInput);

// console.log("Floor value: " + " " + floorValue);

// D 

// let ceilValue = Math.ceil(userInput);

// console.log("Ceil value: " + " " + ceilValue);

// Q2

// A
// let userInput2 = prompt("Enter a negative floating point number");
// console.log("Number: " + " " + userInput2);
// B
// let roundOff2 = Math.round(userInput2);

// console.log("Round off value: " + " " + roundOff2);

// C
// let floorValue2 = Math.floor(userInput2);

// console.log("Floor value: " + " " + floorValue2);

// D 

// let ceilValue2 = Math.ceil(userInput2);

// console.log("Ceil value: " + " " + ceilValue2);

// Q3

// let absoluteValue = prompt("Enter a number to find its absolute value");
// console.log("The absolute value of " + absoluteValue + " is " + Math.abs(absoluteValue));

// Q4

// let randomValue = Math.random();
// console.log("Random value: " + randomValue);

// Q5

// let rendomCoinValue = Math.random() * 2;
// let coinValue = Math.floor(rendomCoinValue) + 1;
// console.log("Coin value: " + coinValue);

// if (coinValue === 1) {
//     console.log("Random coin value: Tails");
// } else {
//     console.log("Random coin value: Heads");
// }

// Q6
// let randomValueDice = Math.random() * 100;
// console.log("Random value between 1 and 100: " +Math.round(randomValueDice));

// Q7

// let userWeight = prompt("Enter your weight in kilograms");
// userWeight = Math.random() * 10;
// console.log("Your weight is: " + Math.round(userWeight) + "kilograms");

// Q8

// let secretNumber = Math.floor(Math.random() * 10) + 1;
// let userGuess = prompt("Guess the secret number between 1 and 10");

// if (userGuess == secretNumber) {
//     console.log("Congratulations! You guessed the secret number: " + secretNumber);
// } else {
//     console.log("Sorry, the secret number was: " + secretNumber + "your try again!");
// }


// Chater 31-34

// Q1

// let currentDate = new Date();
// console.log(currentDate);

// let currenttime =  currentDate.getTime();
// console.log("current time: " + currenttime);

// Q2

// let currentMonth = currentDate.getMonth();
// alert("Current month: " + (currentMonth + 1));

// Q3

// let currentDay = currentDate.getDay();
// let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
// alert("Current day: " + days[currentDay]);

// Q4

// if (currentDay == 6 || currentDay == 0) {
//     alert("It's Fun day");
//     console.log("It's a fun day");
// }

// Q5

// let currentDateOfMonth = currentDate.getDate();
// if (currentDateOfMonth < 16) {
//     alert("First fifteen days of the month");
// }else {
//     alert("Last days of the month");
// }

// Q6
// let currentDateOfMonth = todayDate.getDate();
// let currentTime = todayDate.getTime();
// let currentHour = todayDate.getHours();
// let currentMinute = todayDate.getMinutes();
// let currentSecond = todayDate.getSeconds();

// console.log("Current Date" , + currentDateOfMonth);
// console.log("Elapsed milliseconds since january 1 , 1970 :" , + currentTime);
// console.log("Elapsed minutes since january 1 , 1970 :" , + currentMinute);
// console.log("Elapsed seconds since january 1 , 1970 :" , + currentSecond);

// Q7
// let todayDate = new Date();
// let todayHours = todayDate.getHours();

// if (todayHours >= 12) {
//     console.log("Current hours: " + todayHours + " " + "it's" +" " + "PM");
// }else {
//     console.log("Current hours: " + todayHours + " " + "it's" +" " + "AM");
// }

// Q8

// new Date (year , month , day , hours , minutes , seconds , milliseconds)
// let laterDate = new Date(2020, 11, 31);
// console.log("Later date: " + laterDate);


// Chapter 35-38

// Q1
// function currentDate() {
//     let currentDate = new Date();
//     console.log(currentDate);
// }

// function currentTime() {
//     let currentDate = new Date();
//     let currentHour = currentDate.getHours();
//     let currentMinute = currentDate.getMinutes();
//     let currentSecond = currentDate.getSeconds();
//     console.log("Current time: " + currentHour + ":" + currentMinute + ":" + currentSecond);
// }

// currentDate();
// currentTime();
// Q2

// function greetUser(firstName, lastName) {
//     let fullName = firstName + " " + lastName;
//     console.log("Hello, " + fullName + "!");
// }

// greetUser("Bilal", "Khan");

// Q3
    // function calculateSum(a, b) {
    //     return a + b;
    // }

    // console.log("Sum: " + calculateSum(5, 10));

// Q4

function calculateFactorial(num1,num2,operator) {
    console.log("Number 1: " + num1);
    console.log("Number 2: " + num2);
    console.log("Operator: " + operator);
    console.log("Result: " + eval(num1 + operator + num2));
    return eval(num1 + operator + num2);
}

calculateFactorial(5, 3, "+");

// Q5
