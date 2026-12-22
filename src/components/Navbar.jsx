import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { ArrowUpRight, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { isAuthenticated } = useAuth();

  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Courses', to: '/courses' },
    { label: 'Mentorship', to: '/mentorship' },
    { label: 'Apps', to: '/apps' },
    { label: 'Events', to: '/events' },
    { label: 'About', to: '/about' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <Link to="/" className="brand-logo">
          <div className="brand-icon">S</div>
          <div>
            <div className="brand-text-top">
              <span>SAGAR</span> Stack
            </div>
            <div className="brand-text-sub">LEARN • BUILD • SHIP</div>
          </div>
        </Link>

        <div className="nav-links">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Link
            to="/admin"
            className="btn-secondary"
            style={{ padding: '8px 14px', fontSize: '12.5px' }}
            title="Admin Portal"
          >
            <Shield size={14} />
            {isAuthenticated ? 'Admin' : 'Admin Login'}
          </Link>
          <a
            href="https://whatsapp.com/channel"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Join Community <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
    </div>
  );
}
