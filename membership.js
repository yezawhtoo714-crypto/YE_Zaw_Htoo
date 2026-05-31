const selectedPlanInput = document.getElementById("selectedPlan");
const form = document.getElementById("memberForm");
const message = document.getElementById("message");

function selectPlan(planName) {
  selectedPlanInput.value = planName;
  message.textContent = `${planName} plan selected. Please complete the form.`;
  message.style.color = "#ffd18a";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const plan = selectedPlanInput.value.trim();

  if (!name || !email || !plan) {
    message.textContent = "Please fill all fields and choose a plan.";
    message.style.color = "#ff9b9b";
    return;
  }

  if (!validateEmail(email)) {
    message.textContent = "Please enter a valid email address.";
    message.style.color = "#ff9b9b";
    return;
  }

  message.textContent = `Thank you, ${name}! Your ${plan} membership is submitted.`;
  message.style.color = "#9cffb0";

  form.reset();
});

function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return pattern.test(email);
}