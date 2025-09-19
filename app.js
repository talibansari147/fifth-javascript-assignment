// CHAPTER NO TWENTY ONE TO TWENTY FIVE

// 1)
// var firstname = prompt("Enter your First Name");
// var lastname = prompt("Enter your Last Name");
// var fullname = firstname+ " " +lastname;

// alert("Welcome to my website Mr/Ms "+fullname);

// 2)
// var phonename = prompt("Enter your favourite Phone Name");
// var length = phonename.length;

// document.write("<h2> My Favourite Phone is: ",phonename,"</h2>");
// document.write("<h2> Lenght of String:",length);

// 3)
// var str = "Pakistani";
// var indexnum =str.IndexOf("n");

// document.write("String: ",str,"<br>");
// document.write("Index of 'n': ",indexnum);

// 4)
// var str = "Hello World";
// var lastindex = str.lastIndexOf("l");

// document.write("String: ",str,"<br>");
// document.write("Last index of 'l': ",lastindex);

// 5)
// var str = "Pakistani";
// var charindex = str.charAt(3);

// document.write("String: ",str,"<br>");
// document.write("Character at index 3: ",charindex)

// 6)
// var firstname = prompt("Enter your first Name");
// var lastname = prompt("Enter your last Name");
// var fullname = firstname+ " " +lastname;

// alert("Welcome to my website Mr/Ms "+fullname);

// 7)
// var cityname = "Hyderabad";
// var replaceword = cityName.replace("Hyder","Islam");

// document.write("City: ",cityname,"<br>");
// document.write("After replacement: ",replaceword)

// 8)
// var message = "Ali and sami are bestfriends. They play cricket and football together.";
// var replaceword = message.replaceAll("and" , "&");

// document.write("Message: <br>",message,"<br>");
// document.write("Message after replacement: <br>",replaceword);

// 9)

// var str = "472";

// document.write("Value: ",str,"<br>");
// document.write("Type: ",typeof str,"<br>");

// var num = +str;

// document.write("Value: ",num,"<br>");
// document.write("Type: ",typeof num,"<br>");

// 10)
// var userinput = prompt("Enter any  word to convert it into capital");
// var capital = userInput.toUpperCase();

// document.write("User input: ",userinput,"<br>");
// document.write("Upper case: ",capital);

// 11)
// var userinput = prompt("Enter any  word to convert it into title case");
// var titleCase = userInput.slice(0,1).toUpperCase();
// var remaininput = userinput.slice(1,);

// document.write("User input: ",userinput,"<br>");
// document.write("Tittle case: ",titleCase + remaininput);

// 12)
// var num = 35.36;
// var str = num.toString().replace(".","");

// document.write("Number: ",num,"<br>")
// document.write("Result: ",str)

// 13)
// var username = prompt("Enter your user name");

// for(var i = 0; i < username.length;i++){
//     var charcode = username.charCodeAt(i);

//     if(charcode === 33 || charcode === 44 || charcode === 46 || charcode === 64){
//         alert("Invalid username! Please avoid using [!, . , @]");
//         username = prompt("Enter a valid username without [!, . , @]:");
//         i = -1;
//     }
// }
// document.write("Your Valid Username is: " + username);

// 14)
// var bakeryitems = ["cake","applepie","cookies","chips","patties"];
// var Userinput = prompt("Welcome to Khan's Bakery. What do you want to order sir/ma'am?");
// var matchfound = "no";

// for (var i = 0; i < bakeryitems.length; i++) {
//     if (Userinput.toLowerCase() === bakeryitems[i].toLowerCase()) { 
//         matchFound = "yes";
//         document.write(bakeryitems[i], "is available at index ", i , " in our bakery");
//         break; 
//     }
// }
// if (matchFound === "no") {
//     document.write(UserInput, "is not available in our bakery");
// }

// Question 15

// var password = prompt("Enter your password:");

// if (password.length < 6) {
//   alert("Password must be at least 6 characters long.");
// } else if (!isNaN(password.charAt(0))) {
//   alert("Password should not start with a number.");
// } else if (!/[a-zA-Z]/.test(password) || !/[0-9]/.test(password)) {
//   alert("Password must contain both alphabets and numbers.");
// } else {
//   alert("Password is valid!");
// }

// 16)
// var university = "University of karachi";
// var arry = university.split("");

// document.write(arry);


// 17)
// var userinput = prompt("Enter any word");
// var lastchar = userinput.charAt(userinput.length-1);

// document.write("Last Character: ",lastchar)

// var userinput = prompt("Enter any word");
// var lastchar = userinput.slice(-1);

// document.write("Last Character: ",lastchar)

// 18)
// var text = "The quick brown fox jumps ove lazy the dog. ";
// var lowercase = text.toLowerCase();
// var count = 0;

// for(var i = 0 ; i <text.length;i++){
//     if (lowercase.slice(i,i+3) === "the")
//         count++
// }
// document.write("Number of occurrences of 'the': " + count);

// CHAPTER NO TWENTY SIX TO THIRTY

// 1)
// var num = +prompt("Enter a positive integer:");

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num));

// 2)
// var num = +prompt("Enter a negative floating point number:");

// document.write("Number: " + num + "<br>");
// document.write("Round off value: " + Math.round(num) + "<br>");
// document.write("Floor value: " + Math.floor(num) + "<br>");
// document.write("Ceil value: " + Math.ceil(num));

// 3)
// var num = +prompt("Enter a number:");

// document.write("The absolute value of " + num + " is " + Math.abs(num));

// 4)
// var dice = Math.floor(Math.random() * 6) + 1;

// document.write("Random dice value: " + dice);

// 5)
// var toss = Math.random();

// if (toss < 0.5) {
//     document.write("Random coin value: Heads");
// } else {
//     document.write("Random coin value: Tails");
// }

// 6)
// var randomNumber = Math.floor(Math.random() * 100) + 1;

// document.write("Random number between 1 and 100: " + randomNumber);

// 7)
// var userinput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");
// var weight = parseFloat(userinput);

// document.write("The weight of user is " + weight + " kilograms");

// 8)
// var secretnumber = Math.floor(Math.random() * 10) + 1;
// var userguess = parseInt(prompt("Guess the secret number (between 1 and 10):"));

// if (userguess === secretnumber) {
//     alert("Congratulations! You guessed the correct number ");
// } else {
//     alert("Sorry! The secret number was " + secretNumber);
// }