import React, { useEffect, useState } from 'react';
import { Rocket, FileText, ArrowUpRight } from 'lucide-react';
import { appsApi } from '../api/services';
import { mockApps } from '../data/mockData';

export default function AppsPage() {
  const [apps, setApps] = useState(mockApps);

  useEffect(() => {
    let mounted = true;
    appsApi
      .getAll()
      .then((res) => {
        if (mounted && Array.isArray(res.data) && res.data.length > 0) {
          setApps(res.data);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="grid-bg" style={{ paddingBottom: '80px' }}>
      <div style={{ textAlign: 'center', padding: '40px 24px 36px' }}>
        <h1
          style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            marginBottom: '14px',
          }}
        >
          Tools we build, <span style={{ color: 'var(--primary)' }}>for the Sagar journey.</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '15.5px', maxWidth: '580px', margin: '0 auto 24px' }}>
          A growing suite of free apps that helps Sagar Stack learners land roles, ship faster, and
          stand out.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="pill-badge pill-blue">Free forever</span>
          <span className="pill-badge" style={{ background: '#fff', border: '1px solid var(--border-light)' }}>
            Built in public
          </span>
          <span className="pill-badge" style={{ background: '#fff', border: '1px solid var(--border-light)' }}>
            Learner-first
          </span>
        </div>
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
            <Rocket size={18} />
          </div>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 800 }}>Live now</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Use these today</p>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '22px',
          }}
        >
          {apps.map((app) => (
            <div key={app.id} className="card" style={{ padding: '24px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: '20px',
                }}
              >
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: '14px',
                    background: 'var(--primary)',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <FileText size={22} />
                </div>
                <span className="pill-badge pill-blue" style={{ fontSize: '11px' }}>
                  • LIVE NOW
                </span>
              </div>

              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{app.name}</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '20px' }}>
                {app.description}
              </p>

              <a
                href={app.downloadUrl || '#'}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ padding: '9px 18px', fontSize: '13px' }}
              >
                Open app <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
