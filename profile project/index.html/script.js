
  const readMoreBtn = document.getElementById('read-more-btn');
  const moreText = document.querySelector('.more-text');

  readMoreBtn.addEventListener('click', () => {
    moreText.style.display = (moreText.style.display === 'block') ? 'none' : 'block';
    readMoreBtn.textContent = (readMoreBtn.textContent === 'Read More') ? 'Read Less' : 'Read More';
  });


  // Read More Toggle
document.querySelectorAll(".read-more").forEach(button => {
  button.addEventListener("click", () => {
    const hiddenText = button.nextElementSibling;
    hiddenText.style.display =
      hiddenText.style.display === "block" ? "none" : "block";
    button.textContent =
      hiddenText.style.display === "block" ? "Read Less" : "Read More";
  });
});

// Show More Projects
document.getElementById("show-more").addEventListener("click", () => {
  document.querySelectorAll(".project-card.hidden").forEach(card => {
    card.classList.remove("hidden");
  });
  document.getElementById("show-more").style.display = "none";
});
