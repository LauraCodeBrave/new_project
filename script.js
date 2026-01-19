alert("Welcome to our book store")
document.querySelectorAll(".card button").forEach(button => {
  button.addEventListener("click", () => {
    alert("Added to cart!");
  });
});
/* Count downs */
let time = 40;
let interval = null; /*learned that null can be used instead of creating an empty variable that might not be fulled understood by java script and considered undefined*/

var timer = document.getElementsById("timer");
var message = document.getElementById("message");

var startBtn = document.getElementsById("start");

startBtn.addEventListener("click", function () {
  if (interval === null) {
    interval = setInterval(function () {
      if (time > 0) {
        time--;
        timer.textContent = time;
      } else {
        clearInterval(interval);
        interval = null;
        message.textContent = "This book is now available";
      }
    }, 1000);
  }
});

