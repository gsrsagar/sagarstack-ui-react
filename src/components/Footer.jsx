import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Camera, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" style={{ marginBottom: '16px' }}>
              <div className="brand-icon">S</div>
              <div>
                <div className="brand-text-top">
                  <span>SAGAR</span> Stack
                </div>
                <div className="brand-text-sub">LEARN • BUILD • SHIP</div>
              </div>
            </Link>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px', lineHeight: 1.6, maxWidth: '380px', marginBottom: '20px' }}>
              Industry-relevant tech mentorship in Telugu — for undergraduates, freshers, career-gap aspirants and NON-IT to IT switchers. Rooted in the wisdom of Bharat.
            </p>
            <div style={{ display: 'flex', gap: '10px' }}>
              <a
                href="https://youtube.com/@SagarStack"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ padding: '10px', borderRadius: '50%' }}
                aria-label="YouTube"
              >
                <Play size={16} />
              </a>
              <a
                href="https://instagram.com/sagar_stack"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ padding: '10px', borderRadius: '50%' }}
                aria-label="Instagram"
              >
                <Camera size={16} />
              </a>
              <a
                href="https://whatsapp.com/channel"
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
                style={{ padding: '10px', borderRadius: '50%' }}
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          <div>
            <div className="footer-heading">EXPLORE</div>
            <ul className="footer-links">
              <li><Link to="/courses">Courses</Link></li>
              <li><Link to="/mentorship">Mentorship</Link></li>
              <li><Link to="/apps">Apps</Link></li>
              <li><Link to="/events">Events</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <div className="footer-heading">CONNECT</div>
            <ul className="footer-links">
              <li><a href="https://youtube.com/@SagarStack" target="_blank" rel="noreferrer">YouTube @SagarStack</a></li>
              <li><a href="https://instagram.com/sagar_stack" target="_blank" rel="noreferrer">Instagram @sagar_stack</a></li>
              <li><a href="https://whatsapp.com/channel" target="_blank" rel="noreferrer">WhatsApp Community</a></li>
              <li><Link to="/admin">Admin</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © 2026 Sagar Stack · LEARN • BUILD • SHIP
        </div>
      </div>
    </footer>
  );
}
