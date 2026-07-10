import './style.css';
import './dashboard.css';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { initScene } from './scene.js';
import { runIntro, initAnimations } from './animations.js';
import { initCursor } from './cursor.js';
import { initContactForm } from './contact.js';
import { initDashboard } from './dashboard.js';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Smooth scroll (Lenis) driven by GSAP's ticker, synced with ScrollTrigger
if (!reduced) {
  const lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Anchor links scroll smoothly through Lenis
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: 0 });
      }
    });
  });
}

initCursor();
initScene(reduced);
initContactForm();
initDashboard();
runIntro(reduced, () => initAnimations(reduced));
