// The first-visit tour: one card at a time, pointing at the real thing on the page.

const GAP = 14;
const EDGE = 12;

/**
 * Where the card goes: under what it explains, above it when there is no room,
 * and in the middle when there is nothing to point at. Boxes are { left, top,
 * width, height }, `view` is { width, height }.
 */
export function placeCard(target, card, view) {
  const clamp = (value, size, whole) => Math.max(EDGE, Math.min(value, whole - size - EDGE));
  if (!target) return { left: clamp((view.width - card.width) / 2, card.width, view.width), top: clamp((view.height - card.height) / 2, card.height, view.height) };
  const below = target.top + target.height + GAP;
  const above = target.top - GAP - card.height;
  const top = below + card.height + EDGE <= view.height || above < EDGE ? below : above;
  return {
    left: clamp(target.left + target.width / 2 - card.width / 2, card.width, view.width),
    top: clamp(top, card.height, view.height)
  };
}

const seen = (node) => {
  const box = node?.getBoundingClientRect();
  return box && box.width > 0 && box.height > 0 ? box : null;
};

/**
 * Runs the tour in `dialog`. A step is { target?, title, text, before?, extra? }:
 * `target` is a selector, `before` prepares the page, `extra` returns a node for
 * the card. Resolves when the visitor finishes or skips; Escape skips.
 */
export function runTour(dialog, steps, t, start = 0) {
  const part = (name) => dialog.querySelector(`.tour-${name}`);
  let index = start;
  let target = null;

  const place = () => {
    const box = target && seen(target);
    const light = part('light');
    light.hidden = !box;
    dialog.classList.toggle('is-plain', !box);
    if (box) Object.assign(light.style, { left: `${box.left - 6}px`, top: `${box.top - 6}px`, width: `${box.width + 12}px`, height: `${box.height + 12}px` });
    const card = part('card');
    const { left, top } = placeCard(box, { width: card.offsetWidth, height: card.offsetHeight }, { width: window.innerWidth, height: window.innerHeight });
    Object.assign(card.style, { left: `${left}px`, top: `${top}px` });
  };

  const show = () => {
    const step = steps[index];
    step.before?.();
    target = step.target ? document.querySelector(step.target) : null;
    target?.scrollIntoView({ block: 'center', inline: 'center' });
    part('count').textContent = t('tourCount', { step: index + 1, total: steps.length });
    part('title').textContent = step.title;
    part('text').textContent = step.text;
    part('extra').replaceChildren(...[step.extra?.()].filter(Boolean));
    part('back').hidden = index === 0;
    part('skip').hidden = index === steps.length - 1;
    part('next').textContent = t(index === steps.length - 1 ? 'tourDone' : 'tourNext');
    place();
    part('next').focus();
  };

  return new Promise((resolve) => {
    const events = new AbortController();
    const on = (node, type, run) => node.addEventListener(type, run, { signal: events.signal });
    on(part('next'), 'click', () => {
      index += 1;
      if (index < steps.length) show();
      else dialog.close();
    });
    on(part('back'), 'click', () => { index -= 1; show(); });
    on(part('skip'), 'click', () => dialog.close());
    on(dialog, 'close', () => { events.abort(); resolve(); });
    on(window, 'resize', place);
    on(window, 'scroll', place);
    dialog.showModal();
    show();
    // The card grows when its connection line changes.
    const size = new ResizeObserver(place);
    size.observe(part('card'));
    events.signal.addEventListener('abort', () => size.disconnect());
  });
}
