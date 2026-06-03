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

// gsap có thể chưa nạp được (CDN chậm/bị chặn trên mạng di động). Dùng typeof
// để truy cập an toàn ngay cả khi biến chưa được khai báo.
const hasGsap = typeof gsap !== 'undefined';

// Ẩn loading screen một cách "chống lỗi": chạy được dù không có gsap, dù
// WebGL lỗi, hay sự kiện 'load' không bao giờ bắn. Đây là điểm mấu chốt khiến
// trước đây màn hình bị kẹt ở 0% trên điện thoại.
let loaderHidden = false;
const hideLoader = () => {
  if (loaderHidden || !loadingScreen) {
    return;
  }
  loaderHidden = true;

  // Dừng tween tiến trình đang chạy để nó không ghi đè lại con số 100%.
  if (progressTween) progressTween.kill();
  if (loadingBar) loadingBar.style.width = '100%';
  if (loadingText) loadingText.textContent = '100%';

  const remove = () => {
    loadingScreen.style.display = 'none';
  };

  if (hasGsap) {
    gsap.to(loadingScreen, {
      opacity: 0,
      duration: 0.6,
      delay: 0.2,
      ease: 'power2.out',
      onComplete: remove,
    });
  } else {
    // Fallback không cần gsap: fade bằng CSS rồi ẩn hẳn.
    loadingScreen.style.transition = 'opacity 0.6s ease';
    loadingScreen.style.opacity = '0';
    window.setTimeout(remove, 600);
  }
};

// Tiến trình giả 0 -> 90% trong lúc tài nguyên đang tải (chỉ khi có gsap).
let progressTween = null;
if (hasGsap) {
  gsap.to(loadingBar, { width: '90%', duration: 1.2, ease: 'power2.out' });
  gsap.set(loadingText, { textContent: '0%' });
  progressTween = gsap.to({ value: 0 }, {
    value: 90,
    duration: 1.2,
    ease: 'power2.out',
    onUpdate() {
      loadingText.textContent = `${Math.round(this.targets()[0].value)}%`;
    },
  });
}

// Khởi tạo scene 3D & animations — nếu WebGL lỗi trên máy yếu/di động thì vẫn
// không được chặn việc ẩn loading screen bên dưới.
let disposeScene = () => {};
try {
  disposeScene = initThreeScene(heroCanvas) || disposeScene;
} catch (error) {
  console.error('initThreeScene failed:', error);
}

try {
  setupAnimations();
} catch (error) {
  console.error('setupAnimations failed:', error);
}

// Ẩn loader khi trang tải xong; nếu 'load' đã bắn trước đó thì ẩn ngay.
if (document.readyState === 'complete') {
  hideLoader();
} else {
  window.addEventListener('load', hideLoader);
}

// Phao cứu sinh: dù 'load' không bắn hay có lỗi ở đâu đó, không bao giờ để
// loading screen che toàn trang quá 6 giây.
window.setTimeout(hideLoader, 6000);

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
