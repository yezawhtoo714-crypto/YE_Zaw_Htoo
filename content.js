const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", () => {
  document.querySelector(".content-section").scrollIntoView({
    behavior: "smooth"
  });
});
const memberCards = document.querySelectorAll(".member-card");

memberCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "0 18px 45px rgba(0, 0, 0, 0.15)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "0 12px 35px rgba(0, 0, 0, 0.08)";
  });
});