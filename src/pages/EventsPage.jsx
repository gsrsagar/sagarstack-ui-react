import React, { useEffect, useState } from 'react';
import { Calendar, Clock, Radio, ArrowUpRight } from 'lucide-react';
import { eventsApi } from '../api/services';
import { mockEvents } from '../data/mockData';

export default function EventsPage() {
  const [events, setEvents] = useState(mockEvents);
  const [registeredIds, setRegisteredIds] = useState({});

  useEffect(() => {
    let mounted = true;
    eventsApi
      .getAll()
      .then((res) => {
        if (mounted && Array.isArray(res.data) && res.data.length > 0) {
          setEvents(res.data);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const handleRegister = async (event) => {
    try {
      await eventsApi.register(event.id);
      setRegisteredIds((prev) => ({ ...prev, [event.id]: true }));
    } catch {
      // If unauthenticated or mock event, still open session URL
      if (event.locationOrUrl) {
        window.open(event.locationOrUrl, '_blank', 'noreferrer');
      }
    }
  };

  return (
    <div className="grid-bg" style={{ paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', padding: '40px 24px 36px' }}>
        <h1
          style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            marginBottom: '12px',
          }}
        >
          Day 80 Live Sessions - Dec 20th 2026
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '15.5px', maxWidth: '600px', margin: '0 auto 22px' }}>
          The Live Sessions for the whole day for Day 80 - End to End - Project Implementation
        </p>
        <span className="pill-badge pill-blue">
          <Calendar size={14} /> Live sessions, workshops &amp; recordings
        </span>
      </div>

      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '50%',
              background: 'var(--primary)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Radio size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 800 }}>Upcoming events</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Save the date and join us live.
            </p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(330px, 1fr))',
            gap: '20px',
          }}
        >
          {events.map((ev) => {
            const dt = ev.startsAt ? new Date(ev.startsAt) : new Date();
            const dateStr = dt.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            });
            const timeStr = dt.toLocaleTimeString('en-US', {
              hour: '2-digit',
              minute: '2-digit',
            });

            return (
              <div
                key={ev.id}
                className="card"
                style={{ padding: '22px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '14px',
                    }}
                  >
                    <span className="pill-badge pill-blue" style={{ fontSize: '11px' }}>
                      • UPCOMING
                    </span>
                    <span className="pill-badge pill-green" style={{ fontSize: '11px' }}>
                      • {ev.type || 'LIVE'}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '15.5px', fontWeight: 700, lineHeight: 1.4, marginBottom: '12px' }}>
                    {ev.title}
                  </h3>

                  <div
                    style={{
                      display: 'flex',
                      gap: '14px',
                      fontSize: '12.5px',
                      color: 'var(--text-muted)',
                      marginBottom: '18px',
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Calendar size={13} /> {dateStr}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                      <Clock size={13} /> {timeStr}
                    </span>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => handleRegister(ev)}
                    className="btn-primary"
                    style={{ padding: '9px 18px', fontSize: '13px' }}
                  >
                    <Radio size={14} />{' '}
                    {registeredIds[ev.id] ? 'Registered' : 'Join session'}{' '}
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
