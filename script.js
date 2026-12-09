// Hero demo: the ayah's words light up in reading order as if being recited, one is flagged
// as a mistake, then the loop starts again. The static markup already shows the finished
// state, so with reduced motion (or no JS) nothing needs to happen.

const STEP_MS = 650;
const HOLD_STEPS = 6; // steps the finished line stays on screen before restarting

/** State of word `i` when the reciter is at word `cursor` (-1 = not started). */
const wordState = (i, cursor, mistake) =>
  i > cursor ? 'pending' : i === cursor ? 'cur' : i === mistake ? 'wrong' : 'ok';

/** Next cursor: one word on, then a hold at the end, then back to the start. */
const nextCursor = (cursor, count) => (cursor + 1 < count + HOLD_STEPS ? cursor + 1 : -1);

function playDemo(line) {
  const words = [...line.querySelectorAll('[data-w]')];
  const mistake = words.findIndex((w) => w.hasAttribute('data-mistake'));
  let cursor = -1;
  const paint = () => words.forEach((w, i) => { w.dataset.state = wordState(i, cursor, mistake); });
  paint();
  setInterval(() => {
    cursor = nextCursor(cursor, words.length);
    paint();
  }, STEP_MS);
}

const line = document.querySelector('[data-demo]');
if (line && matchMedia('(prefers-reduced-motion: no-preference)').matches) playDemo(line);
