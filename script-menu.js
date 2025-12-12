
const menuCards = document.querySelectorAll(".menu-card");

menuCards.forEach(card => {
  card.addEventListener("click", () => {
    const name = card.querySelector("h3").textContent;
    const price = card.querySelector(".price").textContent;
    alert(name + " - " + price);
  });
});
