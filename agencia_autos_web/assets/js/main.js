/* ==========================================================
   JAVASCRIPT EDITABLE
   - Selección de autos y actualización del panel de detalles.
   - Botones de anterior/siguiente del carrusel.
   - Menú móvil y año automático.
   ========================================================== */
const carSlider = document.querySelector('#carSlider');
const carCards = Array.from(document.querySelectorAll('.car-card'));
const prevButton = document.querySelector('#prevCar');
const nextButton = document.querySelector('#nextCar');

function selectCar(card) {
  // Marca solo una tarjeta a la vez con el marco neón.
  carCards.forEach((item) => {
    const selected = item === card;
    item.classList.toggle('is-selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });

  // Actualiza los datos del vehículo elegido en el panel inferior.
  document.querySelector('#detailName').textContent = card.dataset.name;
  document.querySelector('#detailDescription').textContent = card.dataset.description;
  document.querySelector('#detailYear').textContent = card.dataset.year;
  document.querySelector('#detailKm').textContent = card.dataset.km;
  document.querySelector('#detailFuel').textContent = card.dataset.fuel;
  document.querySelector('#detailPrice').textContent = card.dataset.price;
}

carCards.forEach((card) => {
  card.addEventListener('click', () => selectCar(card));
});

function slideByCard(direction) {
  // Desplaza el carrusel aproximadamente el ancho de una tarjeta.
  const firstCard = carCards[0];
  const gap = parseFloat(getComputedStyle(carSlider).columnGap) || 20;
  const distance = firstCard.getBoundingClientRect().width + gap;
  carSlider.scrollBy({ left: direction * distance, behavior: 'smooth' });
}
prevButton.addEventListener('click', () => slideByCard(-1));
nextButton.addEventListener('click', () => slideByCard(1));

// Menú adaptable para pantallas pequeñas.
const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
});
mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Año actualizado automáticamente en el pie de página.
document.querySelector('#year').textContent = new Date().getFullYear();
