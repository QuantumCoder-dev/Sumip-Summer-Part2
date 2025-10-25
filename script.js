
let current = 0;
const reviews = document.querySelectorAll(".review");
const dots = document.querySelectorAll(".dot");

function showReview(index) {
  reviews.forEach((review, i) => {
    review.classList.remove("active");
    dots[i].classList.remove("active");
  });
  reviews[index].classList.add("active");
  dots[index].classList.add("active");
}

setInterval(() => {
  current = (current + 1) % reviews.length;
  showReview(current);
}, 4000);
// ===== Enhanced Scroll Animation (appear + disappear) =====
const sections = document.querySelectorAll(
  ".navbar, .interface, .brands, .reviews, .bottom, .button-bar"
);

function animateSections() {
  const triggerBottom = window.innerHeight * 0.8;

  sections.forEach((sec) => {
    const rect = sec.getBoundingClientRect();
    // When section is visible → show it
    if (rect.top < triggerBottom && rect.bottom > 100) {
      sec.classList.add("show");
      sec.classList.remove("hide");
    } 
    // When section goes out of view → hide it again
    else {
      sec.classList.add("hide");
      sec.classList.remove("show");
    }
  });
}

window.addEventListener("scroll", animateSections);
window.addEventListener("load", animateSections);
