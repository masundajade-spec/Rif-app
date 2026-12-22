const paths = {
  Dashboard: 'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
  Library: 'M3 4h4v16H3zM8 6h4v14H8zM14 5l4-1 4 15-4 1z',
  Notes: 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  Tests: 'M8 5H5v16h14V5h-3M9 3h6v4H9zM8 14l3 3 5-6',
  Chat: 'M21 11a9 8 0 0 1-9 8H9l-6 3 1.5-6.5A9 8 0 1 1 21 11ZM8 9h8m-8 4h5',
  More: 'M4 6h16M4 12h16M4 18h16',
  Syllabus: 'M3 6l2 2 3-4m-5 9 2 2 3-4M3 20h4M12 6h9m-9 7h9m-9 7h9',
  Videos: 'M2 5h13v14H2zM15 10l7-4v12l-7-4',
  Flashcards: 'M4 14 2 5l15-3 1 4M6 8h16v13H6zM10 13h8m-8 4h5',
  Analytics: 'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
  Leaderboard: 'M7 3h10v5c0 9-10 9-10 0ZM7 5H3q0 7 5 7m9-7h4q0 7-5 7M12 15v5m-5 1h10',
  Parent: 'M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM2 21v-2a8 6 0 0 1 16 0v2m0-17q5 4 0 7m1 3q4 2 3 7',
  Teacher: 'M2 9 12 4l10 5-10 5zM6 11v6q6 5 12 0v-6m4-2v8',
  Admin: 'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM8 12l3 3 5-6',
  Moon: 'M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z',
  Sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
};

export function Icon({ name, size = 21 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24"
      fill="none" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

const destinations = [
  ['Dashboard', 'Home'], ['Library', 'Library'], ['Notes', 'Notes'],
  ['Tests', 'Tests'], ['Chat', 'Chat'], ['More', 'More'],
];

export function MobileBar({ screen, setScreen, name, isDark, setIsDark, handleLogout, t }) {
  const current = destinations.some(([id]) => screen === id) ? screen : 'More';
  return (
    <div className="mobile-bar" style={{ background: t.sidebar }}>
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
          <Icon name={isDark ? 'Sun' : 'Moon'} size={17} />{isDark ? 'Light' : 'Dark'}
        </button>
        <button onClick={handleLogout}>Log out</button>
      </div>
    </div>
  );
}
