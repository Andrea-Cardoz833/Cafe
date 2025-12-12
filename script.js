const offerText = document.getElementById("offerText");
const offerButton = document.getElementById("offerButton");

offerButton.addEventListener("click", () => {
  offerText.textContent = "This Week's Offer: Buy 1 Cappuccino, Get 1 Doughnut Free!";
});