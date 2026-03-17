// Selecciona todos los enlaces internos (aquellos <a> cuyo href comienza con "#") para aplicar scroll suave personalizado al hacer clic.
const scrollLinks = document.querySelectorAll('a[href^="#"]');

scrollLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    const start = window.pageYOffset;
    const end = target.offsetTop - 80;
    const duration = 900;

    let startTime = null;

    function animateScroll(currentTime) {
      if (!startTime) startTime = currentTime;

      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);

      const ease = easeInOutCubic(progress);

      window.scrollTo(0, start + (end - start) * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animateScroll);
      }
    }

    requestAnimationFrame(animateScroll);
  });
});

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Slider del hero: rota la imagen activa cada 3s
const sliderImages = document.querySelectorAll(
  ".hero-image-slider .slider-img",
);
let sliderIndex = 0;

if (sliderImages.length > 0) {
  setInterval(() => {
    sliderImages[sliderIndex].classList.remove("active");
    sliderIndex = (sliderIndex + 1) % sliderImages.length;
    sliderImages[sliderIndex].classList.add("active");
  }, 3000);
}

// Services: muestra/oculta el detalle (agrega/quita .active al card)
const serviceButtons = document.querySelectorAll(".details-button");

serviceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const serviceItem = button.closest(".service-item");
    serviceItem.classList.toggle("active");
  });
});
