// Device-local UI state only. Never restore privileged tools or resume a test attempt.
const destinations = new Set([
  'Dashboard', 'Library', 'Notes', 'Tests', 'Chat', 'More', 'Syllabus',
  'Analytics', 'Leaderboard', 'Flashcards', 'Videos',
]);
const key = (id, part) => 'rif:v1:' + id + ':' + part;

export function readSetting(name) {
  try { return JSON.parse(localStorage.getItem(name)); }
  catch { return null; }
}

export function saveSetting(name, value) {
  try {
    if (value == null) localStorage.removeItem(name);
    else localStorage.setItem(name, JSON.stringify(value));
  } catch { /* Navigation still works with device storage disabled. */ }
}

export function rememberScreen(id, screen) {
  saveSetting(key(id, 'screen'), destinations.has(screen) ? screen : null);
}

export function lastScreen(id) {
  const screen = readSetting(key(id, 'screen'));
  return destinations.has(screen) ? screen : 'Dashboard';
}

export function clearPosition(id) {
  if (!id) return;
  saveSetting(key(id, 'screen'), null);
  saveSetting(key(id, 'note'), null);
}

export function saveNotePosition(id, position) {
  saveSetting(key(id, 'note'), position);
}

export function notePosition(id) {
  const saved = readSetting(key(id, 'note'));
  if (!['ZIMSEC','Cambridge'].includes(saved?.filter) ||
      !['A-Level','O-Level'].includes(saved.level) ||
      !['subjects','topics','notes'].includes(saved.step) ||
      (saved.step !== 'subjects' && !saved.subject) ||
      (saved.step === 'notes' && !saved.topic) ||
      (saved.subject != null && typeof saved.subject !== 'string') ||
      (saved.topic != null && typeof saved.topic !== 'string')) return null;
  return { ...saved, y: Number.isFinite(saved.y) ? Math.max(0, saved.y) : 0 };
}
