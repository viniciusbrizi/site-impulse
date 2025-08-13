document.addEventListener("DOMContentLoaded", function () {
  // Efeito digitação na mensagem .msg
  const elemento = document.querySelector(".msg");
  if (elemento) {
    const texto = "Às vezes... Um impulso é tudo que você precisa!";
    let i = 0;

    (function digitar() {
      if (i < texto.length) {
        elemento.textContent += texto.charAt(i++);
        setTimeout(digitar, 80);
      }
    })();
  }

  // Scroll suave para próxima seção (filho direto do body)
document.getElementById('scrollBtn').addEventListener('click', function() {
    // Encontra a seção para onde a rolagem deve ir
    const secaoDestino = document.getElementById('secao-destino');

    // Rola suavemente para a seção
    secaoDestino.scrollIntoView({
        behavior: 'smooth'
    });
});
});
const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.querySelector('.prev');
  const nextBtn = document.querySelector('.next');
  let current = 0;
  let slideInterval = setInterval(nextSlide, 4000);

  function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    slides[index].classList.add('active');
    dots[index].classList.add('active');
    current = index;
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  function prevSlide() {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 20000);
  }

  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetInterval(); });
  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetInterval(); });
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const index = parseInt(dot.getAttribute('data-index'));
      showSlide(index);
      resetInterval();
    });
  });
  // Coloque aqui as outras funções JS que precisar, também dentro do DOMContentLoaded


const cards = document.querySelectorAll('.portfolio-card');
  cards.forEach((card, index) => {
    card.style.transitionDelay = `${index * 0.1}s`;
    card.addEventListener('mouseenter', function () {
      this.style.transform = 'scale(1.05) translateY(-10px)';
    });
    card.addEventListener('mouseleave', function () {
      this.style.transform = 'scale(1)';
    });
  });

