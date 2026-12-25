// Tells an open tab that a newer build of the site is live.

const CHECK_EVERY = 5 * 60 * 1000;

// The commit only exists on the deployed site; without it the version decides.
const buildOf = (info) => info?.commit || info?.version || '';

export const isNewBuild = (loaded, latest) =>
  !!buildOf(loaded) && !!buildOf(latest) && buildOf(loaded) !== buildOf(latest);

// One reload for each build: if the old page comes back anyway, it must not loop.
const RELOADED = 'gacy.reloadedFor';
export const mayReloadFor = (latest, storage) => storage.getItem(RELOADED) !== buildOf(latest);
export const markReloadedFor = (latest, storage) => storage.setItem(RELOADED, buildOf(latest));

/**
 * Compares `loaded` with the live version.json every few minutes and whenever
 * the tab is opened again, and calls `onUpdate` with the live one while they differ.
 */
export function watchForUpdate(loaded, readLatest, onUpdate) {
  let last = Date.now();
  const check = async () => {
    last = Date.now();
    try {
      const latest = await readLatest();
      if (isNewBuild(loaded, latest)) onUpdate(latest);
    } catch {
      // Offline or mid-deploy: the next check tries again.
    }
  };
  setInterval(() => { if (!document.hidden) check(); }, CHECK_EVERY);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - last > 30 * 1000) check();
  });
}
