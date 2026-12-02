'use client';

const SIDEBAR_ITEMS = [
  { id: 'generator', label: 'Generator' },
  { id: 'explore', label: 'Explore' },
  { id: 'harmony', label: 'Harmony' },
  { id: 'moodboards', label: 'Mood Boards' },
  { id: 'favorites', label: 'Favorites' },
  { id: 'history', label: 'History' },
];

function SidebarIcon({ id }) {
  switch (id) {
    case 'generator':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case 'explore':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      );
    case 'harmony':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="9" r="5" />
          <circle cx="9" cy="14" r="5" />
          <circle cx="15" cy="14" r="5" />
        </svg>
      );
    case 'moodboards':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
          <circle cx="9" cy="9" r="2" />
          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
        </svg>
      );
    case 'favorites':
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
      );
    default:
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
  }
}

export default function Sidebar({
  activeTab,
  onNavigate,
  onOpenStudio,
  favoritesCount,
}) {
  return (
    <aside className="studio-sidebar" aria-label="ColorCraft navigation">
      <button
        type="button"
        className="sidebar-brand"
        onClick={() => onNavigate('generator')}
      >
        <span className="sidebar-logo-mark" aria-hidden="true">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <defs>
              <linearGradient id="ccFlame" x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FF7A59" />
                <stop offset="48%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
            </defs>
            <path
              d="M16 3C16 3 26 11.4 26 19.5C26 25.3 21.5 29 16 29C10.5 29 6 25.3 6 19.5C6 11.4 16 3 16 3Z"
              fill="url(#ccFlame)"
            />
            <circle cx="16" cy="20" r="4.5" fill="#FFFFFF" fillOpacity="0.92" />
          </svg>
        </span>
        <span className="sidebar-brand-copy">
          <span className="sidebar-brand-title">ColorCraft</span>
          <span className="sidebar-brand-sub">Every Color Has a Story</span>
        </span>
      </button>

      <nav className="sidebar-nav">
        {SIDEBAR_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`sidebar-nav-item ${activeTab === item.id ? 'is-active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <SidebarIcon id={item.id} />
            <span>{item.label}</span>
            {item.id === 'favorites' && favoritesCount > 0 ? (
              <span className="sidebar-count-pill">{favoritesCount}</span>
            ) : null}
          </button>
        ))}
      </nav>

      <button
        type="button"
        className={`sidebar-studio-card ${activeTab === 'studio' ? 'is-active' : ''}`}
        onClick={onOpenStudio}
      >
        <div className="sidebar-studio-icon" aria-hidden="true">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
            <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
            <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
            <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
          </svg>
        </div>
        <span className="sidebar-studio-title">Color Studio</span>
        <span className="sidebar-studio-sub">Create • Explore • Inspire</span>
        <span className="sidebar-studio-wave" aria-hidden="true" />
      </button>
    </aside>
  );
}
