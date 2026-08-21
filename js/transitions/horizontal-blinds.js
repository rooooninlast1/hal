/**
 * Transition 1: Horizontal Blinds (Dual Expanding Rects)
 */
import { gsap, ScrollTrigger } from '../vendor/index.js';

export function init(stageEl = document.getElementById('stage')) {
  if (!stageEl || !gsap || !ScrollTrigger) return { destroy: () => {} };

  const layers = stageEl.querySelectorAll('.layer');
  const texts = stageEl.querySelectorAll('.txt');
  const progressFills = stageEl.querySelectorAll('.progress-bar .fill');
  const NUM_BLINDS = 30;

  let masterTimeline = null;

  function createBlinds(svg, maskId) {
    const mask = document.createElementNS('http://www.w3.org/2000/svg', 'mask');
    mask.setAttribute('id', maskId);
    mask.setAttribute('maskUnits', 'userSpaceOnUse');

    const topRects = [];
    const botRects = [];
    const bandHeight = 100 / NUM_BLINDS;

    for (let i = 0; i < NUM_BLINDS; i++) {
      const centerY = (i + 0.5) * bandHeight;

      // Top rect expands upward from center
      const rTop = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rTop.setAttribute('x', '0');
      rTop.setAttribute('y', centerY.toString());
      rTop.setAttribute('width', '100%');
      rTop.setAttribute('height', '0');
      rTop.setAttribute('fill', '#ffffff');

      // Bottom rect expands downward from center
      const rBot = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rBot.setAttribute('x', '0');
      rBot.setAttribute('y', centerY.toString());
      rBot.setAttribute('width', '100%');
      rBot.setAttribute('height', '0');
      rBot.setAttribute('fill', '#ffffff');

      mask.appendChild(rTop);
      mask.appendChild(rBot);
      topRects.push(rTop);
      botRects.push(rBot);
    }

    svg.appendChild(mask);
    const image = svg.querySelector('image');
    if (image) {
      image.setAttribute('mask', `url(#${maskId})`);
    }

    return { topRects, botRects, bandHeight };
  }

  function setup() {
    if (masterTimeline) masterTimeline.kill();

    masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: stageEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2.5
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

    // Animate texts and layers
    layers.forEach((layer, layerIdx) => {
      const svg = layer.querySelector('svg');
      if (!svg) return;

      const maskId = `hb-mask-${layerIdx}-${Date.now()}`;
      const { topRects, botRects, bandHeight } = createBlinds(svg, maskId);

      const isFirst = layerIdx === 0;
      const halfHeight = (bandHeight / 2) + 0.1;

      if (isFirst) {
        // Pre-open first layer
        topRects.forEach((r, i) => {
          const centerY = (i + 0.5) * bandHeight;
          r.setAttribute('y', (centerY - halfHeight).toString());
          r.setAttribute('height', halfHeight.toString());
        });
        botRects.forEach((r) => {
          r.setAttribute('height', halfHeight.toString());
        });
        if (texts[0]) {
          gsap.set(texts[0], { opacity: 1, y: 0 });
        }
      } else {
        const layerStart = (layerIdx - 1) * 3;

        // Reveal text in
        if (texts[layerIdx]) {
          masterTimeline.fromTo(texts[layerIdx],
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' },
            layerStart
          );
        }

        // Hide previous text
        if (texts[layerIdx - 1]) {
          masterTimeline.to(texts[layerIdx - 1],
            { opacity: 0, y: -50, duration: 1.2, ease: 'power2.in' },
            layerStart
          );
        }

        // Animate blinds opening
        topRects.forEach((r, i) => {
          const centerY = (i + 0.5) * bandHeight;
          masterTimeline.fromTo(r,
            { y: centerY, height: 0 },
            { y: centerY - halfHeight, height: halfHeight, duration: 2, ease: 'power2.inOut' },
            layerStart + (i * 0.04)
          );
        });

        botRects.forEach((r, i) => {
          masterTimeline.fromTo(r,
            { height: 0 },
            { height: halfHeight, duration: 2, ease: 'power2.inOut' },
            layerStart + (i * 0.04)
          );
        });
      }
    });
  }

  setup();

  const onResize = () => {
    setup();
  };
  window.addEventListener('resize', onResize);

  return {
    destroy() {
      if (masterTimeline) masterTimeline.kill();
      window.removeEventListener('resize', onResize);
    }
  };
}

export const initTransition = init;
