function splitTextChars(element) {
  if (!element) {
    return [];
  }

  const text = element.textContent.trim();
  element.textContent = '';
  element.setAttribute('aria-label', text);

  const chars = [];
  for (const char of text) {
    const span = document.createElement('span');
    span.className = char === ' ' ? 'char char-space' : 'char';
    span.setAttribute('aria-hidden', 'true');
    span.textContent = char === ' ' ? '\u00A0' : char;
    element.appendChild(span);
    chars.push(span);
  }

  return chars;
}

function animateRevealLines(scope = document) {
  scope.querySelectorAll('[data-reveal-line]').forEach((el) => {
    const wrapper = document.createElement('span');
    wrapper.className = 'reveal-line';
    wrapper.innerHTML = `<span>${el.textContent}</span>`;
    el.textContent = '';
    el.appendChild(wrapper);

    gsap.to(wrapper.firstElementChild, {
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 82%',
      },
    });
  });
}

// setupAnimations — Đăng ký toàn bộ animation GSAP + ScrollTrigger.
// Hàm toàn cục (không dùng ES module) để main.js gọi trực tiếp.
function setupAnimations() {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  const heroName = document.getElementById('hero-name');
  const heroChars = splitTextChars(heroName);

  gsap.from(heroChars, {
    opacity: 0,
    y: 30,
    filter: 'blur(8px)',
    duration: 0.8,
    ease: 'power3.out',
    stagger: 0.04,
    delay: 0.55,
  });

  gsap.from('.reveal-badge', {
    opacity: 0,
    y: 20,
    duration: 0.8,
    ease: 'power3.out',
    delay: 0.2,
  });

  gsap.from('.hero-panel', {
    opacity: 0,
    x: 60,
    rotateY: -12,
    duration: 1,
    ease: 'power3.out',
    delay: 0.35,
  });
  // Reveal tên theo từng ký tự để tạo cảm giác mở đầu cao cấp hơn.

  animateRevealLines();

  // About: fade-up nhẹ khi vào viewport.
  gsap.from('#about .glass-card, #about .about-copy', {
    opacity: 0,
    y: 50,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '#about',
      start: 'top 78%',
    },
  });

  // Skills: stagger theo từng ô để grid xuất hiện có nhịp.
  gsap.from('#skills .skill-card', {
    opacity: 0,
    y: 30,
    scale: 0.92,
    duration: 0.7,
    ease: 'power3.out',
    stagger: 0.08,
    scrollTrigger: {
      trigger: '#skills',
      start: 'top 72%',
    },
  });

  // Projects: từng card bay lên nhẹ khi scroll.
  gsap.from('#projects .project-card', {
    opacity: 0,
    y: 60,
    duration: 0.9,
    ease: 'power3.out',
    stagger: 0.12,
    scrollTrigger: {
      trigger: '#projects',
      start: 'top 70%',
    },
  });

  gsap.utils.toArray('.timeline-item').forEach((item) => {
    const content = item.querySelector('.timeline-content');
    gsap.to(content, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: item,
        start: 'top 78%',
      },
    });
  });

  // Timeline: mỗi mốc công việc tự bung lên khi chạm viewport.
  gsap.to('.hero-name', {
    yPercent: -4,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  gsap.to('#hero .hero-panel', {
    y: 120,
    ease: 'none',
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true,
    },
  });

  ScrollTrigger.matchMedia({
    '(min-width: 1024px)': () => {
      // Chỉ pin hero trên desktop để tránh ảnh hưởng trải nghiệm mobile.
      ScrollTrigger.create({
        trigger: '#hero',
        start: 'top top',
        end: '+=120%',
        pin: true,
        pinSpacing: true,
      });
    },
  });

  ScrollTrigger.refresh();
}
