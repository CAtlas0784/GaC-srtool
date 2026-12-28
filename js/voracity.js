// Voracity Corrosion and Aha's Help of GaCy GO (/api/aha-help). In game mode
// the stage decides; in custom mode every battle gets the chosen levels.

/** The settings in the server's answer, or null from a server without modes. */
export function readVoracity(reply) {
  if (typeof reply?.mode !== 'string') return null;
  return {
    // '' until one is chosen: the server then works as it did before the modes.
    mode: ['game', 'custom'].includes(reply.mode) ? reply.mode : '',
    voracity: Number(reply.voracity_level) || 0,
    help: Number(reply.level) || 0
  };
}

/** The body that saves them, or null while no mode is chosen. */
export function voracityRequest({ mode, voracity, help }) {
  if (mode === 'game') return { mode };
  if (mode === 'custom') return { mode, voracity_level: voracity, level: help };
  return null;
}

/** Whether saving would change anything: the levels only count in custom mode. */
export const sameVoracity = (a, b) => JSON.stringify(voracityRequest(a)) === JSON.stringify(voracityRequest(b));
