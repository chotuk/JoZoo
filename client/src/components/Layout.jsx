import { Outlet, NavLink } from 'react-router-dom';

const NAV = [
  { to: '/map',     icon: '🗺️',  label: 'Map'     },
  { to: '/animals', icon: '🦁',  label: 'Animals' },
  { to: '/today',   icon: '📅',  label: 'Today'   },
  { to: '/scan',    icon: '📷',  label: 'Scan'    },
];

export default function Layout() {
  return (
    <div className="app-shell">
      <div className="page-content">
        <Outlet />
      </div>
      <nav className="bottom-nav">
        {NAV.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
          >
            <span className="nav-icon">{icon}</span>
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
