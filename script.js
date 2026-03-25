function showMessage() {
  alert("Спасибо! Мы скоро свяжемся с вами.");
}

// Анимация при скролле
const elements = document.querySelectorAll('.fade');

function checkScroll() {
  elements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 50) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', checkScroll);
checkScroll();