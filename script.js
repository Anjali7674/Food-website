// Contact Form Submission (just for demo)
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Thank you for contacting us! We'll reply soon.");
  this.reset();
});