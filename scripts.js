// JavaScript DOM Manipulation Assignment

// 📘 Instructions:
// ● Use document.querySelector() to select elements from the HTML.
// ● Use .value to get input values.
// ● Use .innerHTML or .style to update content or styles.
// 🧩 Questions:
// 1. Select a paragraph with id "message" and change its text to "Welcome!".
// document.querySelector("#message").textContent = "Welcome!";

// // 2. Get the value from an input with id "nameInput" and display it inside a div with id
// // "result".
// function showName() {
//     let name = document.querySelector("#nameInput").value;
//     document.querySelector("#result").textContent = "Hello, " + name + "!";
// }

// // 3. When a button is clicked, change the background color of a section with id
// // "container" to light blue.
// function changeColor() {
//     document.querySelector("#container").style.backgroundColor = "lightblue";
// }

// 4. Select a heading (h1) with id "mainTitle" and change its color to red.
// document.querySelector("#mainTitle").style.color = "red";

// 5. Get the number from an input with id "num1" and show it inside a paragraph with id
// "output".
// function showNumber() {
//     let number = document.querySelector("#num1").value;
//     document.querySelector("#output").textContent = "You entered: " + number;
// }

// 6. Select a button with class "submit-btn" and log "Button Clicked" to the console
// when it's clicked.
// document.querySelector(".submit-btn").addEventListener("click", function() {
//     console.log("Button Clicked");
// });

// 7. Get values from two inputs with ids "first" and "second", add them (as numbers),
// and show the result in a span with id "sum".
// document.querySelector("#calcBtn").addEventListener("click", function() {
//     let num1 = Number(document.querySelector("#first").value);
//     let num2 = Number(document.querySelector("#second").value);

//     let total = num1 + num2;
//     document.querySelector("#sum").textContent = total;
// });

// 8. Change the text of a paragraph with class "description" to "Updated
// successfully".
// document.querySelector(".description").textContent = "Updated successfully";

// 9. Select a div with id "box" and set its width to 200px and background color to green.
// let box = document.querySelector("#box"); 

// box.style.width = "200px";
// box.style.backgroundColor ="green";

// 10. Get the email entered in an input with id "email" and print it in the console.
// function getEmail() {
//     let email = document.querySelector("#email").value;
//     console.log(email);
// }

// 11. Select a paragraph and update its font size to 24px.
// let para = document.querySelector("p");  
// para.style.fontSize = "24px";

// 12. On button click, get a name from input "fullName" and set the text "Hello,
// [name]" inside a div "greeting".
// function showGreeting() {
//     let name = document.querySelector("#fullName").value;
//     document.querySelector("#greeting").textContent = "Hello, " + name;
// }
// // 13. Select an image with id "profilePic" and change its src to another image URL.
// document.querySelector("#profilePic").src = "http://2.bp.blogspot.com/_nJz_VADoBJE/THS7tnBp2fI/AAAAAAAAA-g/BifGpYTmCK8/s1600/birds-3.jpg";

// // 14. Change the text color of all elements with class "highlight" to orange. (Hint: You’ll
// // need querySelectorAll for multiple)
// let highlights = document.querySelectorAll(".highlight");

// highlights.forEach(function(element) {
//   element.style.color = "orange";
// });

// 15. Select a checkbox with id "agree" and check whether it is checked or not, then display
// "Agreed" or "Not Agreed" in a paragraph.
// function checkAgreement() {
//   let checkbox = document.querySelector("#agree");
//   let status = document.querySelector("#status");

//   if (checkbox.checked) {
//     status.textContent = "Agreed";
//   } else {
//     status.textContent = "Not Agreed";
//   }
// }

// 16. Get the selected value from a dropdown (select element) with id "options" and display
// it in "selectedValue" span.
//  let dropdown = document.querySelector("#options");
//     let output = document.querySelector("#selectedValue");

//     dropdown.addEventListener("change", function () {
//       output.textContent = dropdown.value;
//     });

// 17. When a button is clicked, show the current date and time inside a paragraph with id
// "dateTime".
    // let button = document.querySelector("#showBtn");
    // let output = document.querySelector("#dateTime");

    // button.addEventListener("click", function () {
    //   let now = new Date();
    //   output.textContent = now.toString();
    // });


// 18. Select a paragraph with id "togglePara" and hide it (set display: none).
// let para = document.querySelector("#togglePara");
//     let button = document.querySelector("#hideBtn");

//     button.addEventListener("click", function () {
//       para.style.display = "none";
//     });

// 19. Get a user’s age from an input with id "age" and display "Eligible" if age >= 18,
// else "Not Eligible" in a span.
    // let input = document.querySelector("#age");
    // let button = document.querySelector("#checkBtn");
    // let output = document.querySelector("#result");

    // button.addEventListener("click", function () {
    //   let age = Number(input.value);

    //   if (age >= 18) {
    //     output.textContent = "Eligible";
    //   } else {
    //     output.textContent = "Not Eligible";
    //   }
    // });

// 20. When a button is clicked, clear the value of an input with id "searchBox".

  let input = document.querySelector("#searchBox");
    let button = document.querySelector("#clearBtn");

    button.addEventListener("click", function () {
      input.value = "";
    });