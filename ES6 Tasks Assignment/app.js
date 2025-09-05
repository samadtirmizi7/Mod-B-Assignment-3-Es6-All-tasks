// ///////////////////////  PPT SLIDE 1 ////////////////////
// // var a = "apple";
// // let b = "banana";
// // const c = "cherry";

// // function displayFruits() {
// //     console.log(a);
// //     console.log(b);
// //     console.log(c);
// // }
// // displayFruits();

// ///////////////////////  PPT SLIDE 2 ////////////////////
// // function testingVariables() {
// //     var a = "apple";
// //     let b = "banana";
// //     const c = "cherry";
// // }
// // console.log(a);
// // console.log(b);
// // console.log(c); // it is not accessible outside the function

// ///////////////////////  PPT SLIDE 3 ////////////////////
// //  if (true){
// //     var a = "apple"; 
// //     let b = "banana";
// //     const c = "cherry";
// //  }
// //  console.log(a);
// //  console.log(b);
// //  console.log(c);  // var is accessible outside but let and const are not 

// ///////////////////////  PPT SLIDE 4 ////////////////////
// // console.log(a);
// // var a = "apple"; //  error is showing that variable is undefined

// ///////////////////////  PPT SLIDE 5 ////////////////////

// // console.log(a);
// // let a = "apple"; // error is getting that cannot be accessed a before initialization
// // console.log(a);
// // const a = "apple"; // same error which we are getting from let

// ///////////////////////  PPT SLIDE 6  ////////////////////

// // var a = "apple";
// // console.log(a);
// // var a ; // re-declaration is possible with var
// // console.log(a);

// // let a = "apple";
// // console.log(a);
// // let a ; // re-declaration is not possible with let showing error that a is already decleared
// // console.log(a);

// // const a = "apple";
// // console.log(a);
// // const a ; // re-declaration is not possible with const showing error that a is already declared
// // console.log(a);

// ///////////////////////  PPT SLIDE 7 ////////////////////

// // var a = "apple";
// // console.log(a);
// // var a = "banana"; // re-declaration is possible with var
// // console.log(a);

// // let a = "apple";
// // console.log(a);
// // let a = "banana"; // re-declaration is not possible with let showing error that a is already decleared
// // console.log(a);

// // const a = "apple";
// // console.log(a);
// // const a = "banana"; // re-declaration is not possible with const showing error that a is already declared
// // console.log(a);

// ///////////////////////  PPT SLIDE 8 ////////////////////


// // function blockfunc(){
// //     console.log(a);
// //     let a = "apple";
// //     console.log(a);   
// // }

// // function blockfunc(){
// //         console.log(a);
// //         const a = "apple";
// //         console.log(a);
// //     }

// ///////////////////////  PPT SLIDE 9 ////////////////////

// // function demoVar() {
// //     if (true) {
// //         var message = "Hello from var!";
// //     }
// //     console.log(message);
// // }
// // demoVar();

// // for (let i = 1; i <= 3; i++) {
// //     console.log("Iteration:", i);
// // }

// // const pi = 3.14159;
// // console.log("The value of PI is:", pi);

// ///////////////////////  PPT SLIDE 10 ////////////////////

// //  var firstName = "samad";
// //  var lastName = "Tirmizi";
// //  console.log(`my name is ${firstName} ${lastName}`);

// ///////////////////////  PPT SLIDE 11 ////////////////////
 
// // let address = "123 Main Street, apt 4B San Diego CA, 91911123 Main Street, apt 4B San Diego CA, 91911123 Main Street, apt 4B San Diego CA, 91911123 Main Street, apt 4B San Diego CA, 91911123 Main Street, apt 4B San Diego CA, 91911"
// // console.log(`johns adress is ${address}`);

// ///////////////////////  PPT SLIDE 12 ////////////////////

// // let num1 = 10;
// // let num2 = 20;
// // console.log(`the sum of ${num1} and ${num2} is ${num1 + num2}`);

// ///////////////////////  PPT SLIDE 13 ////////////////////

// // function sum (num1,num2){
// //  return num1 + num2;
// // }
// //  let a = 10;
// //  let b = 20;
// //  let result = sum(a, b);
// //  console.log(`The sum of ${a} and ${b} is ${result}`);

// ///////////////////////  PPT SLIDE 14 ////////////////////

// // function myTag(strings, ...values) {
// //     console.log("Strings:", strings);
// //     console.log("Values:", values);
// // }
// // let name = "Samad";
// // let age = 20;

// // myTag`My name is ${name} and I am ${age} years old.`;

// ///////////////////////  PPT SLIDE 15 ////////////////////

// // function myTag(strings,...values){
// //     return strings[0] + values[0].toUpperCase()  + strings[1] + values[1];
// // }
// // let a = "samad";
// // let b = "karachi"
// // console.log(myTag`hello ${a},i live in ${b}`);

// ///////////////////////  PPT SLIDE 16 ////////////////////
// // var currentHour = new Date().getHours();
// // console.log(currentHour);
// // (currentHour < 12) ? console.log("Good Morning!") : console.log("Good Afternoon!");

// ///////////////////////  PPT SLIDE 17 ////////////////////

// // let shoppingList = ["Apples", "Bananas", "Oranges","Mangoes","Pineapples", "Grapes"];
// // let htmlList = `<ul>${shoppingList.map(item => `<li>${item}</li>`)}</ul>`;
// // console.log(htmlList);

// ///////////////////////  PPT SLIDE 18 ////////////////////

// // let backtickChar = `Hello, I am a template literal!`;
// // console.log(`Here its presenting Backtick Task  ${backtickChar}`);

// ///////////////////////  PPT SLIDE 19 ////////////////////

// // let rows = ["Apple", "Banana", "Mango"];

// // let table = `<table border="1">${rows.map(item =>`<tr><td>${item}</td><td>Delicious ${item}</td></tr>
// // `)}
// // </table>
// // `;console.log(table);

// ///////////////////////  PPT SLIDE 20 ////////////////////

// // let age = prompt("Please enter your age:");
// // (age >= 18)? console.log("Yes, You are eligible to vote.") : console.log("NO, You are not eligible to vote.");

// ///////////////////////  PPT SLIDE 21 ////////////////////

// // let num = prompt("Please enter a number:");
// // (num % 2 === 0)? console.log(`The number you have entered is ${num} and it is even.`) : console.log(`The number you have entered is ${num} and it is odd.`);

// ///////////////////////  PPT SLIDE 22 ////////////////////

// // let score = prompt("Please enter your score:");
// // (score >= 90) ? console.log("A") : (score >= 80) ? console.log("B") : (score >= 70) ? console.log("C") : (score >= 60) ? console.log("D") : console.log("F");

// ///////////////////////  PPT SLIDE 23 ////////////////////

// // let isLoggedIn = true;
// // let statusMessage = isLoggedIn ? "Welcome back!" : "Please log in.";
// // console.log(statusMessage);

// ///////////////////////  PPT SLIDE 24 ////////////////////

// // let isMember = true;
// // let purchaseAmount = 500;

// // let discount = (isMember === true && purchaseAmount > 100) ? console.log("You have got a discount!") : 0;

// ///////////////////////  PPT SLIDE 25 ////////////////////
// // function maxValue(a,b){
// //     return (a>b)? console.log(`${a}`) : (a<b)? console.log(`${b}`) : console.log(`${a} is equal to ${b}`);
// // }
// // maxValue(10, 20);

// ///////////////////////  PPT SLIDE 26 ////////////////////

// // function greet(name){
// //     return console.log(`Hello, ${name}!`);
// // }
// // // greet("samad");
// // greet();    

// ///////////////////////  PPT SLIDE 27 ////////////////////

// // let arr = [1,2,3,4,5];
// // let newArray = arr.map(num => (num % 2 === 0 ? num * 2 : num * 3));
// // console.log(newArray);

// ///////////////////////  PPT SLIDE 28 ////////////////////

// // let words = ["cat", "lion", "dog", "tiger"];
// // let longWords = words.filter(word => word.length > 3);
// // console.log(longWords);

// ///////////////////////  PPT SLIDE 29 ////////////////////

// // let originalArray = [1, 2, 3, 4, 5];
// // let copiedArray = [...originalArray];
// // console.log("Original Array:", originalArray);
// // console.log("Copied Array:", copiedArray);

// ///////////////////////  PPT SLIDE 30 ////////////////////

// // let arr1 = [1, 2, 3];
// // let arr2 = [4, 5, 6];

// // let mergedArr = [...arr1, ...arr2];
// // console.log("Merged Array:", mergedArr);

// ///////////////////////  PPT SLIDE 31 ////////////////////

// // let numbers = ["ali","ahmed",31,"karachi"]
// // let restnum = ["apple",...numbers,true]
// // console.log(restnum);

// ///////////////////////  PPT SLIDE 32 ////////////////////

// // let orignalObject = {
// //     namee :"ali",
// //     age: 30,
// //     city: "karachi"
// // }
// // let copiedObject = {...orignalObject};
// // console.log(orignalObject);
// // console.log(copiedObject);
// // orignalObject.namee = "ahmed"
// // console.log(orignalObject);
// // console.log(copiedObject);

// ///////////////////////  PPT SLIDE 33 ////////////////////

// // let object1 = {
// //     name: "ali",
// //     age: 30,
// //     city: "karachi"
// // }
// // let object2 = {
// //     name: "ahmed",
// //     age: 12,
// //     class: "5th"
// // }
// // let mergedObj = {...object1, ...object2}
// // console.log(mergedObj);

// ///////////////////////  PPT SLIDE 34 ////////////////////

// // let user = {
// //     name: "bravo",
// //     age: 44,
// //     email: "bravo7@email.com"
// // }
// // user.email = "bravo7@newemail.com";
// // user.address = "newYork";
// // console.log(user);

// ///////////////////////  PPT SLIDE 35 ////////////////////
// // let num = [3,6,9] 
// // function sumarr(a,b,c){
// //     return a + b + c;
// // }
// // console.log(sumarr(...num));

// ///////////////////////  PPT SLIDE 36 ////////////////////

// // let arr1 = [1, 2, 3];
// // let arr2 = ["ali", "ahmed", "noor"];
// // let arr3 = [true,false];
// // function combineArrays(...array){
// //     return [].concat(...array);
// // }
// // console.log(combineArrays(arr1, arr2, arr3));

// ///////////////////////  PPT SLIDE 37 ////////////////////
// // function multiply(multiplier, ...numbers) {
// //   return numbers.map(num => multiplier * num);
// // }
// // const result = multiply(3, 4, 5, 6);
// // console.log(result);

// ///////////////////////  PPT SLIDE 38 ////////////////////

// // let nestedArray = [[1, 2, 3], [4, 5, 6],7, 8, 9];
// // let copiedArray = [...nestedArray[0]];
// // copiedArray.push("ali");
// // console.log(nestedArray);
// // console.log(copiedArray);

// ///////////////////////  PPT SLIDE 39 ////////////////////
// //  function sum(...numbers) {
// //   let total = 0;
// //   for (let num of numbers) {
// //     total += num;
// //   }
// //   return total;
// // }
// // console.log(sum(10,20));

// ///////////////////////  PPT SLIDE 40 ////////////////////

// // function average(...numbers) {
// //   if (numbers.length === 0) return 0; 
// //   let total = 0;
// //   for (let num of numbers) {
// //     total += num;
// //   }
// //   return total / numbers.length;
// // }
// // console.log(average(10, 20));

// ///////////////////////  PPT SLIDE 41 ////////////////////

// // let numbers = ["samad",21,true,"karachi",99]
// // const [first,...rest] = numbers
// // console.log(numbers);
// // console.log(first);
// // console.log(rest);

// ///////////////////////  PPT SLIDE 42 ////////////////////

// // let colors = ["red", "green", "blue","purple","orange"];
// // const [,,...remainingColors] = colors;
// // console.log(colors);
// // console.log(remainingColors);

// ///////////////////////  PPT SLIDE 43 ////////////////////

// // let object = {
// //     name : "rida",
// //     age: 21,
// //     email: "ridas@email.com",
// //     address: "islamabad"
// // }
// // const {name,email,...rest} = object;
// // console.log(name);
// // console.log(email);
// // console.log(rest);

// ///////////////////////  PPT SLIDE 44 ////////////////////
// // let student = {
// //     id: 1,
// //     name: "ali",
// //     grades: "A",
// //     info:{
// //         age: 18,
// //         major: "Computer Science"
// //     }
// // }

// // const {id,name,major,...rest} = student;
// // console.log(student);
// // console.log(rest);
// // console.log(id);
// // console.log(name);
// // console.log(major);

// ///////////////////////  PPT SLIDE 45 ////////////////////
// // function filterEven(...numbers) {
// //   return numbers.filter(num => num % 2 === 0);
// // }
// // console.log(filterEven(1, 2, 3, 4, 5, 6));

// ///////////////////////  PPT SLIDE 46 ////////////////////
// // function combineAndSort (...numofarr){
// //     return numofarr.flat().sort((a,b) => a - b);
// // }
// // console.log(combineAndSort([1,2,3],[4,5,6]));

// ///////////////////////  PPT SLIDE 47 ////////////////////

// // let fruits = ["apple", "banana", "cherry"];
// // const [firstfruit,secondfruit,thirdfruit] = fruits;
// // console.log(fruits);
// // console.log(firstfruit);
// // console.log(secondfruit);
// // console.log(thirdfruit);

// ///////////////////////  PPT SLIDE 48 ////////////////////

// // let colors = ["red", "green", "blue", "yellow"];
// // const [primaryColor,,tertiaryColor] = colors;
// // console.log(colors);
// // console.log(primaryColor);
// // console.log(tertiaryColor);

// ///////////////////////  PPT SLIDE 49 ////////////////////

// // let numbers = [1, 2, 3, 4, 5];
// // const [firstNumber,...remainingNumbers]= numbers;
// // console.log(numbers);
// // console.log(firstNumber);
// // console.log(remainingNumbers);

// ///////////////////////  PPT SLIDE 50 ////////////////////

// // let person = {
// //     name : "ali",
// //     age : 25,
// //     city : "karachi"
// // }   
// // const {name,age,city} = person
// // console.log(name);
// // console.log(age);
// // console.log(city);

// ///////////////////////  PPT SLIDE 52 ////////////////////

// // const car = { make: "Toyota", model: "Corolla", year: 2022 };
// // const { make: carMake, model: carModel, year: carYear } = car;
// // console.log(carMake, carModel, carYear);

// ///////////////////////  PPT SLIDE 53 ////////////////////

// // const settings = { theme: "dark" };
// // const { theme, language = "English" } = settings;
// // console.log(theme, language);

// ///////////////////////  PPT SLIDE 54 ////////////////////

// // const nestedArray = [[1, 2], [3, 4], [5, 6]];
// // const [[a], [b], [c]] = nestedArray;
// // console.log(a, b, c);

// ///////////////////////  PPT SLIDE 55 ////////////////////


// // const profile = { username: "john123", details: { email: "john@mail.com", address: "USA" } };
// // const { username, details: { email, address } } = profile;
// // console.log(username, email, address);

// ///////////////////////  PPT SLIDE 56 ////////////////////

// // const data = { id: 1, info: [{ name: "Alice" }, { age: 25 }] };
// // const { id, info: [{ name }, { age }] } = data;
// // console.log(id, name, age);

// ///////////////////////  PPT SLIDE 57 ////////////////////


// // function printCoordinates([x, y]) {
// //   console.log("x:", x, "y:", y);
// // }
// // printCoordinates([10, 20]);
// // printCoordinates([5, 15]);

// ///////////////////////  PPT SLIDE 58 ////////////////////


// // function displayUser({ name, age }) {
// //   console.log("Name:", name, "Age:", age);
// // }
// // displayUser({ name: "Ali", age: 22 });
// // displayUser({ name: "Sara", age: 19 });

// ///////////////////////  PPT SLIDE 59 ////////////////////


// // const book = { title: "JS Guide", author: "Sam", year: 2020 };
// // console.log(Object.keys(book));

// ///////////////////////  PPT SLIDE 60 ////////////////////


// // const student = { name: "Ali", age: 20, grade: "A", school: "Ilma" };
// // console.log(Object.keys(student).length);

// ///////////////////////  PPT SLIDE 61 ////////////////////


// // const product = { name: "Laptop", price: 50000, category: "Electronics" };
// // Object.keys(product).forEach(key => console.log(key, ":", product[key]));

// ///////////////////////  PPT SLIDE 62 ////////////////////

// // const movie = { title: "Inception", director: "Nolan", year: 2010, genre: "Sci-Fi" };
// // console.log(Object.values(movie));

// ///////////////////////  PPT SLIDE 63 ////////////////////


// // const scores = { math: 90, science: 85, english: 80 };
// // const sum = Object.values(scores).reduce((a, b) => a + b, 0);
// // console.log(sum);

// ///////////////////////  PPT SLIDE 64 ////////////////////

// // const user = { username: "samad", email: "samad@mail.com", location: "Karachi" };
// // Object.values(user).forEach(value => console.log(value));

// ///////////////////////  PPT SLIDE 65 ////////////////////


// // const car2 = { make: "Honda", model: "Civic", year: 2021 };
// // console.log(Object.entries(car2));

// ///////////////////////  PPT SLIDE 66 ////////////////////

// // const person = { firstName: "Ali", lastName: "Tirmizi", age: 21 };
// // console.log(Object.entries(person));

// ///////////////////////  PPT SLIDE 67 ////////////////////


// // const settings2 = { theme: "dark", notifications: true, privacy: "high" };
// // Object.entries(settings2).forEach(([key, value]) => console.log(key, value));

// ///////////////////////  PPT SLIDE 68 ////////////////////

// // const inventory = { apples: 5, bananas: 12, oranges: 8, grapes: 20 };
// // const filteredKeys = Object.keys(inventory).filter(key => inventory[key] > 10);
// // console.log(filteredKeys);

// ///////////////////////  PPT SLIDE 69 ////////////////////


// // const temperatures = { morning: 20, afternoon: 30, evening: 25 };
// // const fahrenheit = Object.fromEntries(
// //   Object.entries(temperatures).map(([k, v]) => [k, (v * 9/5) + 32])
// // );
// // console.log(fahrenheit);

// ///////////////////////  PPT SLIDE 70 ////////////////////

// const roles = { admin: "A", editor: "E", viewer: "V" };
// const swapped = Object.fromEntries(Object.entries(roles).map(([k, v]) => [v, k]));
// console.log(swapped);

// ///////////////////////  PPT SLIDE 71 ////////////////////

// // const numbers = [1,2,3,4,5,6,7,8,9,10];
// // function filterAndMap(arr, filterFn, mapFn) {
// //   return arr.filter(filterFn).map(mapFn);
// // }
// // console.log(filterAndMap(numbers, n => n % 2 !== 0, n => n * n));
// ///////////////////////  PPT SLIDE 72 ////////////////////

// // const words = ["apple", "banana", "cherry", "date"];
// // function sortAndReduce(arr, sortFn, reduceFn) {
// //   return arr.sort(sortFn).reduce(reduceFn);
// // }
// // const result = sortAndReduce(words, (a,b) => a.localeCompare(b), (acc, w) => acc + " " + w);
// // console.log(result);
// ///////////////////////  PPT SLIDE 73 ////////////////////

// // function greet(name, callback) {
// //   const message = "Hello, " + name;
// //   callback(message);
// // }
// // function printGreeting(msg) {
// //   console.log(msg);
// // }
// // greet("Samad", printGreeting);
// ///////////////////////  PPT SLIDE 74 ////////////////////

// // function fetchData(callback) {
// //   setTimeout(() => {
// //     callback("Data received");
// //   }, 1000);
// // }
// // function displayData(data) {
// //   console.log(data);
// // }
// // fetchData(displayData);
// ///////////////////////  PPT SLIDE 75 ////////////////////

// // const add = (a, b) => a + b;
// // console.log(add(3, 5));
// ///////////////////////  PPT SLIDE 76 ////////////////////

// // const nums = [1,2,3,4,5];
// // const squared = nums.map(n => n * n);
// // console.log(squared);
// ///////////////////////  PPT SLIDE 77 ////////////////////

// // function outer() {
// //   let x = 10;
// //   function inner() {
// //     console.log(x);
// //   }
// //   inner();
// // }
// // outer();
// ///////////////////////  PPT SLIDE 78 ////////////////////

// // function createCounter() {
// //   let count = 0;
// //   return function() {
// //     count++;
// //     console.log(count);
// //   };
// // }
// // const counter1 = createCounter();
// // counter1(); counter1();
// // const counter2 = createCounter();
// // counter2(); counter2();
// ///////////////////////  PPT SLIDE 79 ////////////////////


// function greet2(name, message = "Hello") {
//   console.log(message, name);
// }
// greet2("Ali");
// greet2("Sara", "Hi");
// ///////////////////////  PPT SLIDE 80 ////////////////////


// function calculateArea(width = 10, height = 5) {
//   return width * height;
// }
// console.log(calculateArea());
// console.log(calculateArea(7, 3));
// ///////////////////////  PPT SLIDE 81 ////////////////////
// const numbers2 = [1,2,3,4,5];
// console.log(numbers2.map(n => n*n));
// ///////////////////////  PPT SLIDE 82 ////////////////////


// const words2 = ["apple", "banana", "cherry"];
// console.log(words2.map(w => w.toUpperCase()));
// ///////////////////////  PPT SLIDE 83 ////////////////////


// const numbers3 = [1,2,3,4,5,6,7,8,9,10];
// console.log(numbers3.filter(n => n % 2 === 0));
// ///////////////////////  PPT SLIDE 84 ////////////////////


// const words3 = ["apple", "banana", "cherry", "date"];
// console.log(words3.filter(w => w.length > 5));
// ///////////////////////  PPT SLIDE 85 ////////////////////

// const numbers4 = [1,2,3,4,5];
// numbers4.forEach(n => console.log(n));
// ///////////////////////  PPT SLIDE 86 ////////////////////

// const words4 = ["apple", "banana", "cherry"];
// words4.forEach(w => console.log(w.length));
// ///////////////////////  PPT SLIDE 87 ////////////////////


// const numbers5 = [1,2,3,4,5];
// console.log(numbers5.reduce((a,b) => a+b, 0));
// ///////////////////////  PPT SLIDE 88 ////////////////////


// const words5 = ["Hello", "world", "this", "is", "JavaScript"];
// console.log(words5.reduce((acc, w) => acc + " " + w));
// ///////////////////////  PPT SLIDE 89 ////////////////////


// const numbers6 = [1,3,5,7,8];
// console.log(numbers6.some(n => n % 2 === 0));
// ///////////////////////  PPT SLIDE 90 ////////////////////


// const words6 = ["apple", "banana", "cherry", "date"];
// console.log(words6.some(w => w.length > 5));
// ///////////////////////  PPT SLIDE 91 ////////////////////


// const numbers7 = [2,4,6,8,10];
// console.log(numbers7.every(n => n % 2 === 0));
// ///////////////////////  PPT SLIDE 92 ////////////////////


// const words7 = ["elephant", "giraffe", "hippopotamus"];
// console.log(words7.every(w => w.length > 5));
// ///////////////////////  PPT SLIDE 93 ////////////////////


// const numbers8 = [1,3,5,7,8];
// console.log(numbers8.find(n => n % 2 === 0));
// ///////////////////////  PPT SLIDE 94 ////////////////////


// const words8 = ["apple", "banana", "cherry", "date"];
// console.log(words8.find(w => w.length > 5));
// ///////////////////////  PPT SLIDE 95 ////////////////////

// const numbers9 = [1,3,5,7,8];
// console.log(numbers9.findIndex(n => n % 2 === 0));
// ///////////////////////  PPT SLIDE 96 ////////////////////

// const words9 = ["apple", "banana", "cherry", "date"];
// console.log(words9.findIndex(w => w.length > 5));
// ///////////////////////  PPT SLIDE 97 ////////////////////


// function delay(ms) {
//   return new Promise(resolve => setTimeout(resolve, ms));
// }
// delay(2000).then(() => console.log("Hello, world!"));
// ///////////////////////  PPT SLIDE 98 ////////////////////

// function fetchData2() {
//   return Promise.resolve({ id: 1, name: "Ali" });
// }
// fetchData2().then(data => console.log(data));
// ///////////////////////  PPT SLIDE 99 ////////////////////

// function fetchUserData() {
//   return new Promise((resolve, reject) => {
//     const user = { name: "Samad" }; // missing age
//     if (!user.age) reject("Age property missing!");
//     else resolve(user);
//   });
// }
// fetchUserData()
//   .then(user => console.log(user))
//   .catch(err => console.log("Error:", err));
// ///////////////////////  PPT SLIDE 100 ////////////////////

// function getWeather() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       const success = true;
//       if (success) resolve("Sunny 30°C");
//       else reject("Network error!");
//     }, 1000);
//   });
// }
// getWeather().then(console.log).catch(console.error);
// ///////////////////////  PPT SLIDE 101 ////////////////////

// async function sayHello() {
//   await delay(2000);
//   console.log("Hello, world!");
// }
// sayHello();
// ///////////////////////  PPT SLIDE 102 ////////////////////


// async function getUserData() {
//   try {
//     const data = await fetchUserData();
//     console.log(data);
//   } catch (err) {
//     console.log("Caught error:", err);
//   }
// }
// getUserData();
// ///////////////////////  PPT SLIDE 103 ///////////////////

// function fetchUser() {
//   return Promise.resolve({ name: "Ali", age: 22 });
// }
// function fetchPosts(user) {
//   return Promise.resolve(["Post1", "Post2"]);
// }
// async function getUserAndPosts() {
//   const user = await fetchUser();
//   const posts = await fetchPosts(user);
//   console.log(user, posts);
// }
// getUserAndPosts();

