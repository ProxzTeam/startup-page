const slides = document.getElementById("slides");
const indicadores = document.getElementById("indicadores");

if (slides && indicadores) {
  const indicadoresList = Array.from(indicadores.querySelectorAll(".indicador"));
  const totalSlides = slides.children.length;
  const velocidad = 300;
  const delay = 5000;
  let slideActual = 0;
  let timerId;

  const actualizarIndicadores = () => {
    indicadoresList.forEach((indicador, index) => {
      indicador.classList.toggle("active", index === slideActual);
    });
  };

  const irASlide = (index) => {
    if (index < 0 || index >= totalSlides) {
      return;
    }

    slideActual = index;
    slides.style.transition = `ease-out ${velocidad}ms all`;
    slides.style.transform = `translateX(-${slideActual * 100}%)`;
    actualizarIndicadores();
  };

  const siguienteSlide = () => {
    const siguienteIndex = (slideActual + 1) % totalSlides;
    irASlide(siguienteIndex);
  };

  const reiniciarAutoplay = () => {
    clearInterval(timerId);
    timerId = setInterval(siguienteSlide, delay);
  };

  indicadores.addEventListener("click", (event) => {
    const indicador = event.target.closest(".indicador");

    if (!indicador) {
      return;
    }

    const index = indicadoresList.indexOf(indicador);

    if (index === -1) {
      return;
    }

    irASlide(index);
    reiniciarAutoplay();
  });

  irASlide(0);
  reiniciarAutoplay();
}
