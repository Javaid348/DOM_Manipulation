// JavaScript DOM Manipulation Assignment

// 📘 Instructions:
// ● Use document.querySelector() to select elements from the HTML.
// ● Use .value to get input values.
// ● Use .innerHTML or .style to update content or styles.

// 🧩 Questions:

// 1. Select a paragraph with id "message" and change its text to "Welcome!".
document.querySelector("#message").textContent = "Welcome!";

// 2. Get the value from an input with id "nameInput" and display it inside a div with id "result".
function showName() {
    let name = document.querySelector("#nameInput").value;
    document.querySelector("#result").textContent = name ? "Hello, " + name + "!" : "Please enter a name.";
}

// 3. When a button is clicked, change the background color of a section with id "container" to light blue.
function changeColor() {
    document.querySelector("#container").style.backgroundColor = "lightblue";
}

// 4. Select a heading (h1) with id "mainTitle" and change its color to red.
document.querySelector("#mainTitle").style.color = "red";

// 5. Get the number from an input with id "num1" and show it inside a paragraph with id "output".
function showNumber() {
    let number = document.querySelector("#num1").value;
    document.querySelector("#output").textContent = number !== "" ? "You entered: " + number : "Please enter a number.";
}

// 6. Select a button with class "submit-btn" and log "Button Clicked" to the console when it's clicked.
document.querySelector(".submit-btn").addEventListener("click", function() {
    console.log("Button Clicked");
    alert("Button Clicked! Check the console.");
});

// 7. Get values from two inputs with ids "first" and "second", add them (as numbers), and show the result in a span with id "sum".
document.querySelector("#calcBtn").addEventListener("click", function() {
    let num1 = Number(document.querySelector("#first").value);
    let num2 = Number(document.querySelector("#second").value);
    let total = num1 + num2;
    document.querySelector("#sum").textContent = total;
});

// 8. Change the text of a paragraph with class "description" to "Updated successfully".
document.querySelector(".description").textContent = "Updated successfully";

// 9. Select a div with id "box" and set its width to 200px and background color to green.
let boxElement = document.querySelector("#box"); 
boxElement.style.width = "200px";
boxElement.style.backgroundColor = "green";
boxElement.style.color = "white"; // Added for better visibility

// 10. Get the email entered in an input with id "email" and print it in the console.
function getEmail() {
    let email = document.querySelector("#email").value;
    console.log("Email entered:", email);
    alert("Email logged to console: " + email);
}

// 11. Select a paragraph and update its font size to 24px.
let myPara = document.querySelector("#myPara");  
myPara.style.fontSize = "24px";

// 12. On button click, get a name from input "fullName" and set the text "Hello, [name]" inside a div "greeting".
function showGreeting() {
    let name = document.querySelector("#fullName").value;
    document.querySelector("#greeting").textContent = name ? "Hello, " + name : "Please enter your full name.";
}

// 13. Select an image with id "profilePic" and change its src to another image URL.
document.querySelector("#profilePic").src = "https://images.unsplash.com/photo-1529665253569-6d01c0eaf7b6?auto=format&fit=crop&q=80&w=400";

// 14. Change the text color of all elements with class "highlight" to orange.
let highlights = document.querySelectorAll(".highlight");
highlights.forEach(function(element) {
    element.style.color = "orange";
});

// 15. Select a checkbox with id "agree" and check whether it is checked or not, then display "Agreed" or "Not Agreed".
function checkAgreement() {
    let checkbox = document.querySelector("#agree");
    let status = document.querySelector("#status");
    status.textContent = checkbox.checked ? "Agreed" : "Not Agreed";
}

// 16. Get the selected value from a dropdown (select element) with id "options" and display it in "selectedValue" span.
let dropdown = document.querySelector("#options");
let selectedOutput = document.querySelector("#selectedValue");

dropdown.addEventListener("change", function () {
    selectedOutput.textContent = dropdown.value;
});

// 17. When a button is clicked, show the current date and time inside a paragraph with id "dateTime".
let timeButton = document.querySelector("#showBtn");
let timeOutput = document.querySelector("#dateTime");

timeButton.addEventListener("click", function () {
    let now = new Date();
    timeOutput.textContent = now.toLocaleString();
});

// 18. Select a paragraph with id "togglePara" and hide it (set display: none).
let togglePara = document.querySelector("#togglePara");
let hideButton = document.querySelector("#hideBtn");

hideButton.addEventListener("click", function () {
    togglePara.style.display = "none";
});

// 19. Get a user’s age from an input with id "age" and display "Eligible" if age >= 18, else "Not Eligible".
let ageInput = document.querySelector("#age");
let checkBtn = document.querySelector("#checkBtn");
let eligibilityOutput = document.querySelector("#eligibilityResult");

checkBtn.addEventListener("click", function () {
    let age = Number(ageInput.value);
    if (ageInput.value === "") {
        eligibilityOutput.textContent = "Please enter an age.";
    } else {
        eligibilityOutput.textContent = age >= 18 ? "Eligible" : "Not Eligible";
    }
});

// 20. When a button is clicked, clear the value of an input with id "searchBox".
let searchInput = document.querySelector("#searchBox");
let clearButton = document.querySelector("#clearBtn");

clearButton.addEventListener("click", function () {
    searchInput.value = "";
});
