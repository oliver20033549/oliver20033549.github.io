document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("email-form");
  const input = document.getElementById("email-input");
  const error = document.getElementById("error-message");
  const info = document.getElementById("info-container");
  const emailContainer = document.getElementById("email-container");

  // Your regex (TypeScript-style)
  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = input.value.trim();

    if (!regex.test(email)) {
      error.classList.remove("hide");
      input.style.borderColor = "red";
      info.classList.add("hide");
      return;
    }

    // Valid email
    error.classList.add("hide");
    input.style.borderColor = "#ccc";

    // Hide email input form and show personal info
    emailContainer.classList.add("hide");
    info.classList.remove("hide");

    // Smooth scroll for flair
    info.scrollIntoView({ behavior: "smooth" });
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".mycard");

  cards.forEach((card) => {
    const btn = card.querySelector(".card-toggle-btn");
    const details = card.querySelector(".card-details");

    if (btn && details) {
      btn.addEventListener("click", () => {
        const isTopCard = card.classList.contains("Topcard");
        const isDownCard = card.classList.contains("Downcard");

        const expanded = card.classList.toggle("expanded");

        // Remove previous size classes
        card.classList.remove("small-card", "big-card", "big-down-card");

        if (expanded) {
          // Expanded state
          if (isTopCard) card.classList.add("big-card");
          if (isDownCard) card.classList.add("big-down-card");
        } else {
          // Collapsed state: all small-card
          card.classList.add("small-card");
        }

        btn.textContent = expanded ? "View Less" : "View More";
      });
    }
  });
});
