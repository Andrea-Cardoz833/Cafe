
const heading = document.getElementById("mainHeading");
const extraText = document.getElementById("extraText");
const highlightBtn = document.getElementById("highlightBtn");


highlightBtn.addEventListener("click", () => {
 
  heading.textContent = "About the Twilight Cafe";

  
  extraText.style.color = "gold";
  extraText.style.fontWeight = "bold";

  
  highlightBtn.textContent = "Experience Highlighted!";
  highlightBtn.disabled = true;
});
