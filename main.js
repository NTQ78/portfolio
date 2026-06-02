// main.js — Điều phối chung: loader, Lenis smooth scroll, custom cursor,
// mobile menu, scroll-to-top, form liên hệ, hiệu ứng tilt 3D cho project card,
// và khởi tạo scene Three.js + animations.
// initThreeScene() và setupAnimations() là hàm toàn cục (nạp trước trong index.html).

// Email nhận liên hệ — đổi tại đây
const contactEmail = 'ntquoc.work@gmail.com';
const loadingScreen = document.getElementById('loading-screen');
const loadingBar = document.getElementById('loading-bar');
const loadingText = document.getElementById('loading-text');
const heroCanvas = document.getElementById('hero-canvas');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const scrollTopButton = document.getElementById('scroll-top');
const contactForm = document.getElementById('contact-form');
const currentYear = document.getElementById('current-year');
const cursor = document.getElementById('custom-cursor');

currentYear.textContent = new Date().getFullYear();

if (window.Lenis) {
  const lenis = new window.Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.6,
  });

  const raf = (time) => {
    lenis.raf(time);
    window.requestAnimationFrame(raf);
  };

  window.requestAnimationFrame(raf);
}

if (window.matchMedia('(pointer:fine)').matches) {
  document.body.classList.add('has-cursor');
  cursor.style.opacity = '1';

  window.addEventListener('pointermove', (event) => {
    cursor.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
  });

  document.querySelectorAll('a, button, input, textarea, [data-cursor]').forEach((element) => {
    element.addEventListener('mouseenter', () => cursor.classList.add('is-hovered'));
    element.addEventListener('mouseleave', () => cursor.classList.remove('is-hovered'));
  });
}

menuToggle?.addEventListener('click', () => {
  mobileMenu.classList.toggle('is-open');
  mobileMenu.classList.toggle('hidden');
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('is-open');
    mobileMenu.classList.add('hidden');
  });
});

scrollTopButton?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const subject = String(formData.get('subject') || '').trim();
  const message = String(formData.get('message') || '').trim();

  const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
  const mailBody = encodeURIComponent(`Tên: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;
});

const loaderTween = gsap.to(loadingBar, {
  width: '100%',
  duration: 1.2,
  ease: 'power2.out',
  paused: true,
});

gsap.set(loadingText, { textContent: '0%' });
loaderTween.play();
gsap.to({ value: 0 }, {
  value: 90,
  duration: 1.2,
  ease: 'power2.out',
  onUpdate() {
    loadingText.textContent = `${Math.round(this.targets()[0].value)}%`;
  },
});

const disposeScene = initThreeScene(heroCanvas);
setupAnimations();

window.addEventListener('load', () => {
  gsap.to({ value: 90 }, {
    value: 100,
    duration: 0.5,
    ease: 'power2.out',
    onUpdate() {
      loadingText.textContent = `${Math.round(this.targets()[0].value)}%`;
    },
  });

  gsap.to(loadingScreen, {
    opacity: 0,
    duration: 0.6,
    delay: 0.35,
    ease: 'power2.out',
    onComplete: () => {
      loadingScreen.style.display = 'none';
    },
  });
});

const tiltCards = document.querySelectorAll('[data-tilt]');

const handleTilt = (event, card) => {
  const rect = card.getBoundingClientRect();
  const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
  const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  const rotateX = (-y * 6).toFixed(2);
  const rotateY = (x * 7).toFixed(2);
  card.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
};

tiltCards.forEach((card) => {
  card.addEventListener('pointermove', (event) => handleTilt(event, card));
  card.addEventListener('pointerleave', () => {
    card.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)';
  });
});

window.addEventListener('beforeunload', () => {
  disposeScene();
});
