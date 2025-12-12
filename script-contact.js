const feedbackForm = document.getElementById("feedbackForm");


feedbackForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop normal form submit / page reload

  
  const name = document.getElementById("fname").value.trim();
  const rating = document.getElementById("rating").value;
  const message = document.getElementById("message").value.trim();

  
  if (!name || !message) {
    alert("Please enter your name and feedback before submitting.");
    return;
  }

  
  alert(
    "Thank you, " +
      name +
      "! Your feedback (" +
      rating +
      ") has been received."
  );

 
  feedbackForm.reset();
});