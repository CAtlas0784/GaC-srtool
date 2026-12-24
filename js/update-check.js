// Tells an open tab that a newer build of the site is live.

const CHECK_EVERY = 5 * 60 * 1000;

// The commit only exists on the deployed site; without it the version decides.
const buildOf = (info) => info?.commit || info?.version || '';

export const isNewBuild = (loaded, latest) =>
  !!buildOf(loaded) && !!buildOf(latest) && buildOf(loaded) !== buildOf(latest);

/**
 * Compares `loaded` with the live version.json every few minutes and whenever
 * the tab is opened again, and calls `onUpdate` while they differ.
 */
export function watchForUpdate(loaded, readLatest, onUpdate) {
  let last = Date.now();
  const check = async () => {
    last = Date.now();
    try {
      if (isNewBuild(loaded, await readLatest())) onUpdate();
    } catch {
      // Offline or mid-deploy: the next check tries again.
    }
  };
  setInterval(() => { if (!document.hidden) check(); }, CHECK_EVERY);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - last > 30 * 1000) check();
  });
}
