// Custom cursor with lagging ring + instant dot, and magnetic elements
export function initCursor() {
  const fine = window.matchMedia('(pointer: fine)').matches;
  const cursor = document.getElementById('cursor');
  const dot = document.getElementById('cursor-dot');

  if (!fine || !cursor || !dot) {
    cursor?.remove();
    dot?.remove();
    return;
  }

  document.body.classList.add('has-cursor');

  let x = innerWidth / 2;
  let y = innerHeight / 2;
  let cx = x;
  let cy = y;

  window.addEventListener('mousemove', (e) => {
    x = e.clientX;
    y = e.clientY;
    dot.style.transform = `translate(${x}px, ${y}px)`;
  });

  const loop = () => {
    cx += (x - cx) * 0.15;
    cy += (y - cy) * 0.15;
    cursor.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  };
  loop();

  // Grow the ring over interactive elements
  document.querySelectorAll('a, button, input, textarea').forEach((el) => {
    el.addEventListener('mouseenter', () => cursor.classList.add('is-hover'));
    el.addEventListener('mouseleave', () => cursor.classList.remove('is-hover'));
  });

  // Magnetic pull
  document.querySelectorAll('[data-magnetic]').forEach((el) => {
    el.addEventListener('mousemove', (e) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - r.left - r.width / 2;
      const my = e.clientY - r.top - r.height / 2;
      el.style.transform = `translate(${mx * 0.25}px, ${my * 0.25}px)`;
    });
    el.addEventListener('mouseleave', () => {
      el.style.transform = '';
    });
  });
}
