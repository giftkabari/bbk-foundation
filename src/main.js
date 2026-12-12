import './style.css'

// Our JavaScript goes below this line

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

menuBtn.addEventListener("click", function () {
  mobileMenu.classList.toggle("open");

  const isOpen = mobileMenu.classList.contains("open");
  menuBtn.textContent = isOpen ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", isOpen);
});


// ===== Impact counters =====
const counters = document.querySelectorAll(".counter");

// Start every number at 0
counters.forEach(function (counter) {
  const decimals = Number(counter.dataset.decimals);
  counter.textContent = (0).toFixed(decimals) + counter.dataset.suffix;
});

// Count one number up to its target
function runCounter(counter) {
  const target = Number(counter.dataset.target);
  const decimals = Number(counter.dataset.decimals);
  const suffix = counter.dataset.suffix;
  const duration = 2000;                 // 2000 = 2 seconds
  const startTime = performance.now();

  function update(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);   // slows down near the end

    counter.textContent = (target * eased).toFixed(decimals) + suffix;

    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  requestAnimationFrame(update);
}

// Start counting when a number is half visible on screen
// How often to restart the counting (10000 = 10 seconds)
const repeatEvery = 10000;

// Start counting when a number is half visible on screen
const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      const counter = entry.target;

      runCounter(counter);                       // count the first time

      setInterval(function () {                  // then count again every 30 seconds
        runCounter(counter);
      }, repeatEvery);

      observer.unobserve(counter);               // set this up only once
    }
  });
}, { threshold: 0.5 });

counters.forEach(function (counter) {
  observer.observe(counter);
});


// ===== Footer year =====
// Puts the current year in the copyright line automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Volunteer form: show a thank-you message
const volunteerForm = document.getElementById("volunteer-form");

if (volunteerForm) {
  volunteerForm.addEventListener("submit", (e) => {
    e.preventDefault(); // stop the page from reloading
    document.getElementById("form-note").textContent =
      "Thank you! We will contact you soon.";
    volunteerForm.reset();
  });
}


// Projects gallery: Load More button
const loadMoreBtn = document.getElementById("load-more");

if (loadMoreBtn) {
  loadMoreBtn.addEventListener("click", () => {
    // show the 4 hidden images
    document.querySelectorAll(".gallery-extra").forEach((item) => {
      item.classList.add("show");
    });
    // all images are showing now, so hide the button
    loadMoreBtn.style.display = "none";
  });
}

// Donation page: amount buttons and form
const amountInput = document.getElementById("amount");
const amountButtons = document.querySelectorAll(".amount-btn");
const donationForm = document.getElementById("donation-form");

if (amountInput) {
  // clicking a button fills the amount box and highlights the button
  amountButtons.forEach((button) => {
    button.addEventListener("click", () => {
      amountButtons.forEach((b) => b.classList.remove("active"));
      button.classList.add("active");
      amountInput.value = button.dataset.amount;
    });
  });

  // typing your own amount removes the highlight
  amountInput.addEventListener("input", () => {
    amountButtons.forEach((b) => b.classList.remove("active"));
  });
}

if (donationForm) {
  donationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    document.getElementById("donation-note").textContent =
      "Thank you for your generosity!";
    donationForm.reset();
    amountButtons.forEach((b) => b.classList.remove("active"));
  });
}


const button = document.getElementById('load-more');
const extraCards = document.querySelectorAll('.story-card.extra');

button.addEventListener('click', () => {
  extraCards.forEach((card) => card.classList.add('show'));
  button.remove();
});