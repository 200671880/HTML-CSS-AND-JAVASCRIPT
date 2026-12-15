// BUNA Origin: small, accessible front-end interactions for this student microsite.
document.addEventListener("DOMContentLoaded", () => {
  // Filter the shop cards and announce when a filter has no matches.
  const filter = document.getElementById("roast-filter");
  const cards = [...document.querySelectorAll(".shop-card[data-style]")];
  const emptyMessage = document.getElementById("filter-empty");

  if (filter) {
    const updateCards = () => {
      let visibleCount = 0;
      cards.forEach(card => {
        const show = filter.value === "all" || card.dataset.style === filter.value;
        card.hidden = !show;
        if (show) visibleCount += 1;
      });
      if (emptyMessage) emptyMessage.hidden = visibleCount !== 0;
    };
    filter.addEventListener("change", updateCards);
    updateCards();
  }

  // Keep product quantity within the range shown beside the input.
  const quantity = document.getElementById("quantity");
  document.querySelectorAll(".quantity-btn").forEach(button => {
    button.addEventListener("click", () => {
      if (!quantity) return;
      const min = Number(quantity.min) || 1;
      const max = Number(quantity.max) || 10;
      const current = Number(quantity.value) || min;
      const step = Number(button.dataset.step) || 0;
      quantity.value = String(Math.min(max, Math.max(min, current + step)));
    });
  });

  // Demonstration basket only; this does not create an order or take payment.
  const addButton = document.querySelector(".add-button");
  if (addButton) {
    addButton.addEventListener("click", () => {
      if (quantity && !quantity.reportValidity()) return;
      const count = quantity ? Number(quantity.value) : 1;
      showToast(`${count} × ${addButton.dataset.product} added to your demo bag. No order was placed.`);
    });
  }

  // Contact form: validate in the browser and clearly explain that nothing is sent.
  const contact = document.getElementById("contact-form");
  if (contact) {
    contact.addEventListener("submit", event => {
      event.preventDefault();
      if (!contact.reportValidity()) return;
      const status = document.getElementById("contact-status");
      if (status) status.textContent =
        "Thank you. The form passed validation, but this student demo does not send or store messages.";
      contact.reset();
    });
  }

  // Newsletter form: demonstration only; no email is collected or subscribed.
  const newsletter = document.getElementById("newsletter-form");
  if (newsletter) {
    newsletter.addEventListener("submit", event => {
      event.preventDefault();
      if (!newsletter.reportValidity()) return;
      const status = document.getElementById("newsletter-status");
      if (status) status.textContent =
        "Thank you for your interest. This demonstration does not subscribe or store your email.";
      newsletter.reset();
    });
  }
});

// Announce temporary feedback to assistive technology.
let toastTimer;
function showToast(message) {
  const previous = document.querySelector(".toast");
  if (previous) previous.remove();
  window.clearTimeout(toastTimer);

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.setAttribute("aria-live", "polite");
  toast.textContent = message;
  document.body.appendChild(toast);
  toastTimer = window.setTimeout(() => toast.remove(), 3500);
}
