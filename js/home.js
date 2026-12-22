const photos = document.querySelectorAll('.home-portraits img');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let currentPhoto = 0;
let timer;

function advancePhoto() {
  const next = (currentPhoto + 1) % photos.length;
  if (!photos[next].naturalWidth) return;
  photos[currentPhoto].setAttribute('aria-hidden', 'true');
  photos[next].removeAttribute('aria-hidden');
  currentPhoto = next;
}

function updateRotation() {
  clearInterval(timer);
  if (photos.length > 1 && !reducedMotion.matches && !document.hidden) {
    timer = setInterval(advancePhoto, 2000);
  }
}

document.addEventListener('visibilitychange', updateRotation);
reducedMotion.addEventListener('change', updateRotation);
updateRotation();
