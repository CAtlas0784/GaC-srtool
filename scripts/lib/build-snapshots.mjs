// Which snapshot of the usage dataset to publish. Prydwen's data is collected
// about a week after each game version goes live (4.7: live 11/11/2026,
// collected 18/11/2026), and again later in the same version.
const DAY = 86400000;

const parseDate = (text) => {
  const [day, month, year] = String(text || '').split('/').map(Number);
  return Date.UTC(year, month - 1, day);
};

/** Versions that have both a folder and a date, newest first. */
export function snapshotVersions(folders, config) {
  return folders
    .filter((version) => /^\d+\.\d+\.\d+$/.test(version) && config[version]?.collect_date)
    .sort((left, right) => right.localeCompare(left, undefined, { numeric: true }));
}

/**
 * When the snapshot after this one is due: a week after the next game version,
 * which starts when this version's Anomaly Arbitration ends. Null if unknown.
 */
export function nextSnapshotDue(snapshot) {
  const end = parseDate(snapshot?.aa?.end);
  return Number.isNaN(end) ? null : new Date(end + 7 * DAY);
}
