// The second path lays a wash of colour beneath the pen strokes.
const symbols = {
  Dashboard: ['M2 10 12 2l10 8M5 9v12h5v-6a2 2 0 0 1 4 0v6h5V9M10 9h4', 'M5 8l7-6 7 6v13H5Z'],
  Library: ['M2 3h5v18H2ZM2 7h5m-5 10h5M9 4h4v17H9Zm0 12h4M14.5 5l4-1 3.7 16-4 1ZM17 16l4-1', 'M2 3h5v18H2ZM14.5 5l4-1 3.7 16-4 1Z'],
  Notes: ['M12 6Q8 3 2 4v14q5-1 10 2 5-3 10-2V4q-6-1-10 2v14M5 8l4 1m-4 2 4 1m6-3 4-1m-4 4 4-1', 'M12 6q4-3 10-2v14q-5-1-10 2Z'],
  Tests: ['M14 3H4v18h15v-9M7 8h4m-4 4h2m-2 5h3M12 14l1-4 7-8 2.5 2.5-7 8Z', 'M12 14l1-4 7-8 2.5 2.5-7 8Z'],
  Chat: ['M18 13q0 4-8 4l-6 4 1-5Q2 14 2 10a9 7 0 0 1 15-5M12 9q0-5 5-5t5 5l-1 2 1 4-4-2q-6 0-6-4Z', 'M2 10q0-6 9-7l5 1-4 6 6 3q0 4-8 4l-6 4 1-5Z'],
  More: ['M12 1l4 5-4 4-4-4ZM2 12l4-4 4 4-4 4Zm12 0 4-4 4 4-4 4Zm-2 2 4 4-4 5-4-5Z','M12 1l4 5-4 4-4-4ZM12 14l4 4-4 5-4-5Z'],
  Syllabus: ['M4 5h9m-9 5h6m-6 5h4m-5 5h15v-6M7 21 18 6m-8 11c-2-7 6-14 12-15-1 4-2 7-5 8h-3l2 1q-2 4-6 6Z', 'M10 17Q7 10 22 2q-2 9-12 15Z'],
  Videos: ['M3 5h18v14H3ZM3 8h18M3 16h18M7 5v3m5-3v3m5-3v3M7 16v3m5-3v3m5-3v3M10 10l4 2-4 2Z','M3 5h18v3H3ZM3 16h18v3H3Z'],
  Flashcards: ['M6 8h16v13H6ZM3 16 1 6l16-4 1 3M14 10.5q.6 3.4 4 4-3.4.6-4 4-.6-3.4-4-4 3.4-.6 4-4Z','M6 8h16v13H6Z'],
  Analytics: ['M3 20h19M5 17v-4m5 4v-7m5 7v-5m5 5V7M3 10l7-6 5 3 6-5', 'M3 10l7-6 5 3 6-5v18H3Z'],
  Leaderboard: ['M7 3h10v5c0 10-10 10-10 0ZM7 5H3q0 7 5 7m9-7h4q0 7-5 7M12 16v3m-5 2h10m-8-2h6','M7 3h10v5c0 10-10 10-10 0Z'],
  Parent: ['M3 20c0-10 12-10 12 0M13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm7 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0Zm-5 5q6-1 7 4','M13 6a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 20q6-14 12 0Z'],
  Teacher: ['M1 8 12 3l11 5-11 5ZM6 11v6q6 5 12 0v-6m4-2v8M12 8l10 1','M1 8 12 3l11 5-11 5Z'],
  Admin: ['M12 2q4 3 9 3 0 13-9 17Q3 18 3 5q5 0 9-3ZM9 11V9a3 3 0 0 1 6 0v2m-6 0h6v5H9Z','M12 2q4 3 9 3 0 13-9 17Q3 18 3 5q5 0 9-3Z'],
  Moon: ['M21 14A9 9 0 0 1 10 3.5 9 9 0 1 0 21 14ZM17 3v5m-2.5-2.5h5'],
  Sun: ['M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5'],
  Forward: ['M9 5l7 7-7 7'],
  Back: ['M15 5l-7 7 7 7'],
  Flame: ['M10 2q7 3 6 10l3-4c7 17-20 19-14 3l2 3q5-6 3-12Zm1 19q-3-3 2-7 4 6-2 7Z','M10 2q7 3 6 10l3-4c7 17-20 19-14 3l2 3q5-6 3-12Z'],
  Medal: ['M8 14 6 22l6-3 6 3-2-8M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0ZM12 6l2.5 3-2.5 3-2.5-3Z','M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0Z'],
};

export function Icon({ name, size = 22 }) {
  const [line, wash] = symbols[name];
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {wash && <path d={wash} stroke="none" fill="currentColor" opacity=".19" />}
      <path d={line} />
    </svg>
  );
}

const destinations = [
  ['Dashboard', 'Home'], ['Library', 'Library'], ['Notes', 'Notes'],
  ['Tests', 'Tests'], ['Chat', 'Chat'], ['More', 'More'],
];

export function MobileBar({ screen, setScreen, name, isDark, setIsDark, handleLogout }) {
  const current = destinations.some(([id]) => screen === id) ? screen : 'More';
  return (
    <div className="mobile-bar">
      <nav aria-label="Main navigation">
        {destinations.map(([id, label]) => (
          <button key={id} aria-current={current === id ? 'page' : undefined}
            onClick={() => setScreen(id)}>
            <Icon name={id} /><span>{label}</span>
          </button>
        ))}
      </nav>
      <div className="account-row">
        <span>{name}</span>
        <button onClick={() => setIsDark(!isDark)} aria-label={isDark ? 'Use light mode' : 'Use dark mode'}>
          <Icon name={isDark ? 'Sun' : 'Moon'} size={16} />{isDark ? 'Light' : 'Dark'}
        </button>
        <button onClick={handleLogout}>Log out</button>
      </div>
    </div>
  );
}
