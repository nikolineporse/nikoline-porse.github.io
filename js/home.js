// The first portrait and the introductory links also work without JavaScript.
const portraits = document.querySelector('.home-portraits');
const photos = portraits.querySelectorAll('img');
const controls = portraits.querySelector('.portrait-controls');
const buttons = controls.querySelectorAll('button');
let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + photos.length) % photos.length;
  photos.forEach((photo, i) => {
    photo.hidden = i !== currentPhoto;
    buttons[i].setAttribute('aria-pressed', String(i === currentPhoto));
  });
}

buttons.forEach((button, i) => {
  button.addEventListener('click', () => showPhoto(i));
});
controls.hidden = false;

controls.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(currentPhoto + (event.key === 'ArrowRight' ? 1 : -1));
  buttons[currentPhoto].focus();
});

let swipeStart = null;
portraits.addEventListener('touchstart', event => {
  swipeStart = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });

portraits.addEventListener('touchend', event => {
  if (!swipeStart) return;
  const dx = event.changedTouches[0].clientX - swipeStart.clientX;
  const dy = event.changedTouches[0].clientY - swipeStart.clientY;
  swipeStart = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
    showPhoto(currentPhoto + (dx < 0 ? 1 : -1));
  }
}, { passive: true });
