const images = document.querySelectorAll(".backgroundslider-images img");
let currentIndex = 0;
let slideInterval;

function changeBackground() {
  document.body.style.backgroundImage = `url('${images[currentIndex].src}')`;
}

function changeSlide(step) {
  currentIndex = (currentIndex + step + images.length) % images.length;
  changeBackground();
  resetAutoSlide();
}

const nextSlide = () => changeSlide(1);
const prevSlide = () => changeSlide(-1);

function startAutoSlide() {
  slideInterval = setInterval(() => changeSlide(1), 6000);
}

function resetAutoSlide() {
  clearInterval(slideInterval);
  startAutoSlide();
}

changeBackground();
startAutoSlide();







