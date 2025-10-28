(function () {
  var ex6Button = document.getElementById("ex6_button");
  var ex6Content = document.getElementById("ex6_content");
  var timer = null;
  var counter = 0;
  
  ex6Button.addEventListener("click", function () {
    if (timer === null) {
      ex6Button.textContent = "Stop";
      timer = setInterval(function () {
        counter++;
        ex6Content.textContent = counter;
      }, 1000);
    } else {
      ex6Button.textContent = "Start";
      clearInterval(timer);
      timer = null;
    }
  });
})();