// Simple JavaScript to confirm script is loaded
console.log("Welcome! Your AI website is running.");

// Example: Smooth scroll for internal links (if you add navigation)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
