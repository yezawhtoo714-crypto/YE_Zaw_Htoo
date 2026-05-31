function addReview() {
  const name = document.getElementById("name").value.trim();
  const rating = document.getElementById("rating").value;
  const comment = document.getElementById("comment").value.trim();
  const reviews = document.getElementById("reviews");

  if (name === "" || comment === "") {
    alert("Please fill in your name and review.");
    return;
  }

  const stars = "★★★★★".slice(0, rating) + "☆☆☆☆☆".slice(0, 5 - rating);

  const reviewCard = document.createElement("div");
  reviewCard.className = "review-card";

  reviewCard.innerHTML = `
    <h4>${name}</h4>
    <div class="stars">${stars}</div>
    <p>${comment}</p>
  `;

  reviews.prepend(reviewCard);

  document.getElementById("name").value = "";
  document.getElementById("comment").value = "";
  document.getElementById("rating").value = "5";
}