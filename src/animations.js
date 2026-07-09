import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.innerHTML = words
    .map((w) => `<span class="w"><span>${w}</span></span>`)
    .join(' ');
  return el.querySelectorAll('.w > span');
}

// Preloader counter + curtain reveal, then hero lines slide in
export function runIntro(reduced, onComplete) {
  const preloader = document.getElementById('preloader');
  const count = document.getElementById('preloader-count');
  const heroLines = document.querySelectorAll('.hero__title .line > span');
  const heroMeta = document.querySelector('.hero__meta');
  const header = document.querySelector('.header');

  if (reduced) {
    preloader?.remove();
    onComplete();
    return;
  }

  document.body.classList.add('is-locked');
  const counter = { v: 0 };
  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove('is-locked');
      preloader.style.display = 'none';
      onComplete();
      ScrollTrigger.refresh();
    },
  });

  tl.to(counter, {
    v: 100,
    duration: 1.4,
    ease: 'power2.inOut',
    onUpdate: () => (count.textContent = Math.round(counter.v)),
  })
    .to(preloader, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '+=0.15')
    .from(heroLines, { yPercent: 110, duration: 1, ease: 'power4.out', stagger: 0.09 }, '-=0.45')
    .from(header, { y: -24, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.6')
    .from(heroMeta, { y: 24, autoAlpha: 0, duration: 0.6, ease: 'power2.out' }, '-=0.5');
}

export function initAnimations(reduced) {
  if (reduced) return;

  // Infinite marquee
  gsap.to('#marquee-track', { xPercent: -50, duration: 18, ease: 'none', repeat: -1 });

  // Generic scroll reveals
  document.querySelectorAll('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 48,
      autoAlpha: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 85%' },
    });
  });

  // About statement: word-by-word scrub as you scroll
  const statement = document.getElementById('about-statement');
  if (statement) {
    const words = splitWords(statement);
    gsap.from(words, {
      yPercent: 110,
      opacity: 0,
      stagger: 0.04,
      ease: 'none',
      scrollTrigger: {
        trigger: statement,
        start: 'top 80%',
        end: 'top 35%',
        scrub: true,
      },
    });
  }

  // Work items: index numbers drift on scroll
  document.querySelectorAll('.work__item').forEach((item) => {
    gsap.from(item.querySelector('.work__index'), {
      x: -24,
      ease: 'none',
      scrollTrigger: { trigger: item, start: 'top 90%', end: 'top 40%', scrub: true },
    });
  });

  // Contact title parallax pop
  gsap.from('.contact__title span', {
    yPercent: 40,
    ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top 80%', end: 'top 20%', scrub: true },
  });
}
