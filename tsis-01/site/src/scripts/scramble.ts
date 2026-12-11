/**
 * "Decoding" text effect for stamped labels: when an element with [data-scramble]
 * enters the viewport (or is hovered), its letters cycle through random glyphs and
 * settle left to right. Glyphs not yet settled get the `.ghost` (outlined) class.
 *
 * Progressive enhancement only: without JavaScript, or with reduced motion, the
 * plain label stays as written. The animated element is aria-hidden; the accessible
 * name comes from a visually hidden copy of the label.
 */

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>/_;:{}[]@';
const DURATION = 900; // ms for the whole word to settle
const running = new WeakSet<HTMLElement>();

function randomGlyph(): string {
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

function render(el: HTMLElement, chars: string[], settled: number): void {
  const fragment = document.createDocumentFragment();
  chars.forEach((char, i) => {
    if (char === ' ' || i < settled) {
      fragment.append(char);
      return;
    }
    const span = document.createElement('span');
    span.className = 'ghost';
    span.textContent = randomGlyph();
    fragment.append(span);
  });
  el.replaceChildren(fragment);
}

function scramble(el: HTMLElement): void {
  const text = el.dataset.scramble ?? el.textContent ?? '';
  if (!text || running.has(el)) return;
  running.add(el);
  const chars = [...text];
  const start = performance.now();

  const step = (now: number) => {
    const progress = Math.min(1, (now - start) / DURATION);
    const settled = Math.floor(progress * chars.length);
    if (progress < 1) {
      render(el, chars, settled);
      requestAnimationFrame(step);
    } else {
      el.textContent = text;
      running.delete(el);
    }
  };
  requestAnimationFrame(step);
}

export function initScramble(): void {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-scramble]'));
  if (reduce || targets.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          scramble(entry.target as HTMLElement);
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.6 },
  );

  for (const el of targets) {
    observer.observe(el);
    const trigger = el.closest('a') ?? el;
    trigger.addEventListener('mouseenter', () => scramble(el));
  }
}
