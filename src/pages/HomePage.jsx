import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Radio,
  Play,
  MessageCircle,
  Bell,
  Code2,
  Star,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { mockTracks } from '../data/mockData';

export default function HomePage() {
  const [liveTab, setLiveTab] = useState('upcoming');
  const [activeCategory, setActiveCategory] = useState('All Tracks');

  const categories = ['All Tracks', 'Full Stack', 'Frontend', 'QA & Testing', 'Career & DSA'];
  const filteredTracks =
    activeCategory === 'All Tracks'
      ? mockTracks
      : mockTracks.filter((t) => t.category === activeCategory);

  return (
    <div className="grid-bg" style={{ paddingTop: '16px', paddingBottom: '40px' }}>
      <div className="container">
        {/* Hero Section */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '40px',
            alignItems: 'start',
            marginBottom: '88px',
          }}
        >
          {/* Left Hero */}
          <div style={{ paddingTop: '16px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '24px' }}>
              <span className="pill-badge pill-blue">
                <Radio size={13} /> Live • Telugu • Mon–Fri + Weekend Webinars
              </span>
              <span className="pill-badge pill-green">● Your IP: 127.0.0.1</span>
            </div>

            <h1
              style={{
                fontSize: 'clamp(36px, 5vw, 54px)',
                fontWeight: 800,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                marginBottom: '20px',
              }}
            >
              Industry-ready engineers By Sagar,{' '}
              <span style={{ color: '#5da9e9' }}>crafted in Telugu.</span>
            </h1>

            <p
              style={{
                fontSize: '16px',
                lineHeight: 1.65,
                color: 'var(--text-muted)',
                marginBottom: '28px',
                maxWidth: '540px',
              }}
            >
              Senak 360 is live, no-fluff mentorship for undergraduates, freshers, career-gap
              aspirants and NON-IT to IT switchers — taught the way real teams build software, not
              the textbook way.
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', marginBottom: '36px' }}>
              <a
                href="https://whatsapp.com/channel"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ padding: '13px 24px', fontSize: '14.5px' }}
              >
                <MessageCircle size={17} /> Join WhatsApp Community <ArrowRight size={15} />
              </a>
              <Link
                to="/courses"
                className="btn-secondary"
                style={{ padding: '13px 24px', fontSize: '14.5px' }}
              >
                <Play size={15} fill="currentColor" /> Watch Free Tutorials
              </Link>
            </div>

            {/* Stats */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '14px',
              }}
            >
              {[
                { val: '7+', label: 'TECH TRACKS' },
                { val: '5x/wk', label: 'LIVE SESSIONS' },
                { val: '100%', label: 'INDUSTRY-RELEVANT' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="card"
                  style={{ padding: '18px 14px', textAlign: 'center', borderRadius: '16px' }}
                >
                  <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)' }}>
                    {stat.val}
                  </div>
                  <div
                    style={{
                      fontSize: '10px',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      color: 'var(--text-muted)',
                      marginTop: '4px',
                    }}
                  >
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Hero Widgets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {/* Live Classes Card */}
            <div className="card" style={{ padding: '22px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '16px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      borderRadius: '50%',
                      background: 'var(--primary-light)',
                      color: 'var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Radio size={18} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--primary)' }}>
                      LIVE CLASSES
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      Interactive live coding & doubt sessions
                    </div>
                  </div>
                </div>
                <span className="pill-badge pill-green" style={{ fontSize: '11px' }}>
                  140+ ACTIVE
                </span>
              </div>

              <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
                <button
                  onClick={() => setLiveTab('upcoming')}
                  className={liveTab === 'upcoming' ? 'btn-secondary' : 'nav-link'}
                  style={{
                    padding: '6px 14px',
                    fontSize: '12.5px',
                    borderRadius: '999px',
                    border: liveTab === 'upcoming' ? '1px solid var(--border-light)' : 'none',
                    background: liveTab === 'upcoming' ? '#fff' : 'transparent',
                    fontWeight: 600,
                    color: liveTab === 'upcoming' ? 'var(--primary)' : 'var(--text-muted)',
                  }}
                >
                  Upcoming <span style={{ marginLeft: '4px', opacity: 0.7 }}>0</span>
                </button>
                <button
                  onClick={() => setLiveTab('recorded')}
                  className={liveTab === 'recorded' ? 'btn-secondary' : 'nav-link'}
                  style={{
                    padding: '6px 14px',
                    fontSize: '12.5px',
                    borderRadius: '999px',
                    border: liveTab === 'recorded' ? '1px solid var(--border-light)' : 'none',
                    background: liveTab === 'recorded' ? '#fff' : 'transparent',
                    fontWeight: 600,
                    color: liveTab === 'recorded' ? 'var(--primary)' : 'var(--text-muted)',
                  }}
                >
                  Recorded <span style={{ marginLeft: '4px', opacity: 0.7 }}>5</span>
                </button>
              </div>

              <div
                style={{
                  background: '#f8fbff',
                  border: '1px solid var(--border-light)',
                  borderRadius: '14px',
                  padding: '28px 20px',
                  textAlign: 'center',
                }}
              >
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <Bell size={18} />
                </div>
                <div style={{ fontWeight: 700, fontSize: '14.5px', marginBottom: '4px' }}>
                  {liveTab === 'upcoming'
                    ? 'No Live Classes Scheduled Currently'
                    : '5 Recorded Sessions Available'}
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  Check back soon or join our WhatsApp community for instant updates!
                </div>
                <Link
                  to="/events"
                  style={{ fontSize: '13px', fontWeight: 600, color: 'var(--primary)' }}
                >
                  Watch recorded sessions (5) &gt;
                </Link>
              </div>
            </div>

            {/* Weekly Live Banner Card */}
            <div
              className="card"
              style={{
                padding: '22px',
                background: 'linear-gradient(135deg, #eef6ff 0%, #e0effe 100%)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '18px',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <span className="pill-badge" style={{ background: '#fff', color: 'var(--primary)' }}>
                  ● WEEKLY LIVE
                </span>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                  <span className="pill-badge" style={{ background: '#dbeafe', color: '#1d4ed8' }}>
                    .NET Core
                  </span>
                  <span className="pill-badge" style={{ background: '#ffedd5', color: '#c2410c' }}>
                    Java
                  </span>
                  <span className="pill-badge" style={{ background: '#dcfce7', color: '#15803d' }}>
                    MERN
                  </span>
                  <span className="pill-badge" style={{ background: '#f3e8ff', color: '#7e22ce' }}>
                    Python
                  </span>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '16px',
                  marginTop: '24px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div className="brand-icon" style={{ width: '48px', height: '48px', fontSize: '22px' }}>
                    S
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '18px', letterSpacing: '-0.02em' }}>
                      <span style={{ color: 'var(--primary)' }}>SAGAR</span> STACK
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      Telugu &amp; English Tech Mentorship
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', marginTop: '4px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={13} fill="#f59e0b" color="#f59e0b" />
                      ))}
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', marginLeft: '4px' }}>
                        (4.9/5)
                      </span>
                    </div>
                  </div>
                </div>

                <Link to="/apps" className="btn-secondary" style={{ padding: '8px 14px', fontSize: '12.5px' }}>
                  <Code2 size={14} /> Apps
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Software Engineering Tracks */}
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <span className="pill-badge pill-blue" style={{ marginBottom: '14px' }}>
            <Sparkles size={13} /> SOFTWARE ENGINEERING TRACKS
          </span>
          <h2
            style={{
              fontSize: 'clamp(28px, 4vw, 38px)',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: '12px',
            }}
          >
            Pick a stack. Go deep. Build production apps.
          </h2>
          <div
            style={{
              width: '64px',
              height: '4px',
              background: 'var(--primary)',
              borderRadius: '4px',
              margin: '0 auto 28px',
            }}
          />

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={activeCategory === cat ? 'btn-primary' : 'btn-secondary'}
                style={{ padding: '9px 18px', fontSize: '13px' }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '20px',
          }}
        >
          {filteredTracks.map((track) => (
            <Link
              to="/courses"
              key={track.id}
              className="card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '12px',
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Code2 size={20} />
                </div>
                <span className="pill-badge pill-blue" style={{ fontSize: '10.5px' }}>
                  {track.badge}
                </span>
              </div>
              <h3 style={{ fontSize: '17px', fontWeight: 700 }}>{track.title}</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                {track.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
