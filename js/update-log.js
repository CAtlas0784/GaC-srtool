// The versions shown in Settings, newest first. The text of each one is the
// i18n key below, one change per line.
export const UPDATE_LOG = [
  { version: '1.7.0', date: '2026-12-30' },
  { version: '1.6.34', date: '2026-12-30' },
  { version: '1.6.33', date: '2026-12-30' },
  { version: '1.6.32', date: '2026-12-30' },
  { version: '1.6.31', date: '2026-12-30' },
  { version: '1.6.30', date: '2026-12-29' },
  { version: '1.6.29', date: '2026-12-29' },
  { version: '1.6.28', date: '2026-12-29' },
  { version: '1.6.27', date: '2026-12-28' },
  { version: '1.6.26', date: '2026-12-28' },
  { version: '1.6.25', date: '2026-12-28' },
  { version: '1.6.24', date: '2026-12-28' },
  { version: '1.6.23', date: '2026-12-28' },
  { version: '1.6.22', date: '2026-12-28' },
  { version: '1.6.21', date: '2026-12-28' },
  { version: '1.6.20', date: '2026-12-27' },
  { version: '1.6.19', date: '2026-12-27' },
  { version: '1.6.18', date: '2026-12-27' },
  { version: '1.6.17', date: '2026-12-26' },
  { version: '1.6.16', date: '2026-12-26' },
  { version: '1.6.15', date: '2026-12-26' },
  { version: '1.6.14', date: '2026-12-26' },
  { version: '1.6.13', date: '2026-12-26' },
  { version: '1.6.12', date: '2026-12-26' },
  { version: '1.6.11', date: '2026-12-26' },
  { version: '1.6.10', date: '2026-12-26' },
  { version: '1.6.9', date: '2026-12-26' },
  { version: '1.6.8', date: '2026-12-26' },
  { version: '1.6.7', date: '2026-12-26' },
  { version: '1.6.6', date: '2026-12-25' },
  { version: '1.6.5', date: '2026-12-25' },
  { version: '1.6.4', date: '2026-12-25' },
  { version: '1.6.3', date: '2026-12-25' },
  { version: '1.6.2', date: '2026-12-25' },
  { version: '1.6.1', date: '2026-12-25' },
  { version: '1.6.0', date: '2026-12-25' },
  { version: '1.5.0', date: '2026-12-25' },
  { version: '1.4.0', date: '2026-12-25' },
  { version: '1.3.1', date: '2026-12-24' },
  { version: '1.3.0', date: '2026-12-24' },
  { version: '1.2.4', date: '2026-12-24' },
  { version: '1.2.3', date: '2026-12-24' },
  { version: '1.2.2', date: '2026-12-24' },
  { version: '1.2.1', date: '2026-12-24' },
  { version: '1.2.0', date: '2026-12-24' },
  { version: '1.1.0', date: '2026-12-24' }
];

/** The versions that came after `seen`; only the newest when that is not known. */
export function unseenVersions(seen, log = UPDATE_LOG) {
  const at = log.findIndex(({ version }) => version === seen);
  return log.slice(0, at < 0 ? 1 : at);
}

export const updateLogKey = (version) => `updateLog_${version.replaceAll('.', '_')}`;
