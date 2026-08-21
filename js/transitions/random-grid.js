/**
 * Transition 2: Random Grid SVG Mask
 */
import { gsap, ScrollTrigger } from '../vendor/index.js';

export function init(stageEl = document.getElementById('stage')) {
  if (!stageEl || !gsap || !ScrollTrigger) return { destroy: () => {} };

  const layers = stageEl.querySelectorAll('.layer');
  const texts = stageEl.querySelectorAll('.txt');
  const progressFills = stageEl.querySelectorAll('.progress-bar .fill');

  let masterTimeline = null;

  function getGridDimensions() {
    const w = window.innerWidth;
    if (w < 600) return { cols: 6, rows: 10 };
    if (w < 1024) return { cols: 10, rows: 8 };
    return { cols: 14, rows: 9 };
  }

  function createGrid(svg, maskId) {
    const { cols, rows } = getGridDimensions();
    const mask = document.createElementNS('http://www.w3.org/2000/svg', 'mask');
    mask.setAttribute('id', maskId);
    mask.setAttribute('maskUnits', 'userSpaceOnUse');

    const cellWidth = 100 / cols;
    const cellHeight = 100 / rows;
    const cells = [];

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', `${c * cellWidth}%`);
        rect.setAttribute('y', `${r * cellHeight}%`);
        rect.setAttribute('width', `${cellWidth + 0.1}%`);
        rect.setAttribute('height', `${cellHeight + 0.1}%`);
        rect.setAttribute('fill', '#ffffff');
        rect.setAttribute('opacity', '0');

        mask.appendChild(rect);
        cells.push(rect);
      }
    }

    svg.appendChild(mask);
    const image = svg.querySelector('image');
    if (image) {
      image.setAttribute('mask', `url(#${maskId})`);
    }

    return { cells, cols, rows };
  }

  function setup() {
    if (masterTimeline) masterTimeline.kill();

    masterTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: stageEl,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 2.2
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

      const maskId = `rg-mask-${layerIdx}-${Date.now()}`;
      const { cells } = createGrid(svg, maskId);

      const isFirst = layerIdx === 0;

      if (isFirst) {
        cells.forEach(c => c.setAttribute('opacity', '1'));
        if (texts[0]) gsap.set(texts[0], { opacity: 1, y: 0 });
      } else {
        const layerStart = (layerIdx - 1) * 3;
        const shuffled = gsap.utils.shuffle(cells);

        // Text reveal
        if (texts[layerIdx]) {
          masterTimeline.fromTo(texts[layerIdx],
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 2.6, ease: 'power2.out' },
            layerStart
          );
        }

        if (texts[layerIdx - 1]) {
          masterTimeline.to(texts[layerIdx - 1],
            { opacity: 0, y: -50, duration: 2.0, ease: 'power2.in' },
            layerStart
          );
        }

        // Random grid fade-in
        shuffled.forEach((cell, i) => {
          masterTimeline.fromTo(cell,
            { opacity: 0 },
            { opacity: 1, duration: 0.4, ease: 'power1.out' },
            layerStart + (i * 0.02)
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
