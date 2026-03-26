const track = document.getElementById('slidesTrack');
const slides = track.querySelectorAll('section');
const dotsContainer = document.getElementById('dots');
let currentSlide = 0;
let confettiFired = false;

const dotColors = ['#D11013', '#006CB7', '#F5C518', '#D11013', '#00852B'];

// Build dots
slides.forEach((_, i) => {
  const dot = document.createElement('div');
  dot.className = 'dot w-3 h-3 rounded-full opacity-40';
  dot.style.backgroundColor = dotColors[i] || '#ffffff';
  if (i === 0) { dot.classList.add('active'); dot.style.opacity = '1'; }
  dot.addEventListener('click', () => goToSlide(i));
  dotsContainer.appendChild(dot);
});

// CSS transform + transition handles interruption gracefully —
// mid-transition clicks just smoothly redirect to the new target
function goToSlide(index) {
  if (index < 0 || index >= slides.length) return;
  currentSlide = index;
  track.style.transform = `translateX(-${index * 100}vw)`;
  updateDots();
  checkConfetti();
}

function updateDots() {
  dotsContainer.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
    dot.style.opacity = i === currentSlide ? '1' : '0.4';
  });
}

function checkConfetti() {
  const confettiIndex = Array.from(slides).indexOf(document.getElementById('confettiSlide'));
  if (currentSlide === confettiIndex && !confettiFired) {
    confettiFired = true;
    setTimeout(launchConfetti, 400);
  }
  if (currentSlide !== confettiIndex) {
    confettiFired = false;
  }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
    goToSlide(currentSlide + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    goToSlide(currentSlide - 1);
  }
});

// Wheel navigation
document.addEventListener('wheel', (e) => {
  e.preventDefault();
  if (e.deltaY > 0) goToSlide(currentSlide + 1);
  else if (e.deltaY < 0) goToSlide(currentSlide - 1);
}, { passive: false });

// Click anywhere (except buttons/links) to advance
track.addEventListener('click', (e) => {
  if (e.target.closest('a, button')) return;
  goToSlide(currentSlide + 1);
});

// Local time clock
function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('timer').innerText = h + ':' + m;
}
updateClock();
setInterval(updateClock, 10000);

// Confetti
function launchConfetti() {
  confetti({
    particleCount: 120,
    spread: 70,
    origin: { y: 0.6 }
  });
}
