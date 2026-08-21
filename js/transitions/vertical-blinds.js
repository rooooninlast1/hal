/**
 * Transition 3: Vertical Blinds (Horizontal Dual Expansion)
 */
import { gsap, ScrollTrigger } from '../vendor/index.js';

export function init(stageEl = document.getElementById('stage')) {
  if (!stageEl || !gsap || !ScrollTrigger) return { destroy: () => {} };

  const layers = stageEl.querySelectorAll('.layer');
  const texts = stageEl.querySelectorAll('.txt');
  const progressFills = stageEl.querySelectorAll('.progress-bar .fill');
  const NUM_COLS = 12;

  let masterTimeline = null;

  function createVerticalBlinds(svg, maskId) {
    const mask = document.createElementNS('http://www.w3.org/2000/svg', 'mask');
    mask.setAttribute('id', maskId);
    mask.setAttribute('maskUnits', 'userSpaceOnUse');

    const leftRects = [];
    const rightRects = [];
    const colWidth = 100 / NUM_COLS;

    for (let i = 0; i < NUM_COLS; i++) {
      const centerX = (i + 0.5) * colWidth;

      const rLeft = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rLeft.setAttribute('x', centerX.toString());
      rLeft.setAttribute('y', '0');
      rLeft.setAttribute('width', '0');
      rLeft.setAttribute('height', '100%');
      rLeft.setAttribute('fill', '#ffffff');

      const rRight = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rRight.setAttribute('x', centerX.toString());
      rRight.setAttribute('y', '0');
      rRight.setAttribute('width', '0');
      rRight.setAttribute('height', '100%');
      rRight.setAttribute('fill', '#ffffff');

      mask.appendChild(rLeft);
      mask.appendChild(rRight);
      leftRects.push(rLeft);
      rightRects.push(rRight);
    }

    svg.appendChild(mask);
    const image = svg.querySelector('image');
    if (image) {
      image.setAttribute('mask', `url(#${maskId})`);
    }

    return { leftRects, rightRects, colWidth };
  }

  function setup() {
    if (masterTimeline) masterTimeline.kill();

    masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: stageEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2.0
      },
      onUpdate: () => {
        if (!masterTimeline) return;
        const p = masterTimeline.progress();
        const totalSegments = progressFills.length;
        progressFills.forEach((fill, index) => {
          const segStart = index / totalSegments;
          const segEnd = (index + 1) / totalSegments;
          if (p <= segStart) {
            fill.style.width = '0%';
          } else if (p >= segEnd) {
            fill.style.width = '100%';
          } else {
            const segProgress = (p - segStart) / (segEnd - segStart);
            fill.style.width = `${segProgress * 100}%`;
          }
        });
      }
    });

    layers.forEach((layer, layerIdx) => {
      const svg = layer.querySelector('svg');
      if (!svg) return;

      const maskId = `vb-mask-${layerIdx}-${Date.now()}`;
      const { leftRects, rightRects, colWidth } = createVerticalBlinds(svg, maskId);

      const isFirst = layerIdx === 0;
      const halfWidth = (colWidth / 2) + 0.1;

      if (isFirst) {
        leftRects.forEach((r, i) => {
          const centerX = (i + 0.5) * colWidth;
          r.setAttribute('x', (centerX - halfWidth).toString());
          r.setAttribute('width', halfWidth.toString());
        });
        rightRects.forEach((r) => {
          r.setAttribute('width', halfWidth.toString());
        });
        if (texts[0]) gsap.set(texts[0], { opacity: 1, y: 0 });
      } else {
        const layerStart = (layerIdx - 1) * 3;

        // Text reveal
        if (texts[layerIdx]) {
          masterTimeline.fromTo(texts[layerIdx],
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.8, ease: 'power2.out' },
            layerStart
          );
        }

        if (texts[layerIdx - 1]) {
          masterTimeline.to(texts[layerIdx - 1],
            { opacity: 0, y: -50, duration: 1.4, ease: 'power2.in' },
            layerStart
          );
        }

        // Expand columns
        leftRects.forEach((r, i) => {
          const centerX = (i + 0.5) * colWidth;
          masterTimeline.fromTo(r,
            { x: centerX, width: 0 },
            { x: centerX - halfWidth, width: halfWidth, duration: 1.8, ease: 'power2.inOut' },
            layerStart + (i * 0.08)
          );
        });

        rightRects.forEach((r, i) => {
          masterTimeline.fromTo(r,
            { width: 0 },
            { width: halfWidth, duration: 1.8, ease: 'power2.inOut' },
            layerStart + (i * 0.08)
          );
        });
      }
    });
  }

  setup();

  const onResize = () => setup();
  window.addEventListener('resize', onResize);

  return {
    destroy() {
      if (masterTimeline) masterTimeline.kill();
      window.removeEventListener('resize', onResize);
    }
  };
}

export const initTransition = init;
