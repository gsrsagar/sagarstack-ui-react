import React, { useEffect, useState } from 'react';
import { Users, Calendar, CheckCircle2 } from 'lucide-react';
import { mentorshipApi, membershipsApi } from '../api/services';

export default function MentorshipPage() {
  const [mentors, setMentors] = useState([]);
  const [plans, setPlans] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    mentorshipApi
      .getMentors()
      .then((res) => {
        if (Array.isArray(res.data)) setMentors(res.data);
      })
      .catch(() => {});
    membershipsApi
      .getPlans()
      .then((res) => {
        if (Array.isArray(res.data)) setPlans(res.data);
      })
      .catch(() => {});
  }, []);

  const bookSession = async (mentorId) => {
    const start = new Date(Date.now() + 86400000).toISOString();
    const end = new Date(Date.now() + 90000000).toISOString();
    try {
      await mentorshipApi.book({ mentorId, slotStart: start, slotEnd: end });
      setMessage('Mentorship session booked successfully!');
    } catch (err) {
      setMessage(err.response?.data?.message || 'Please login to book a mentorship session.');
    }
  };

  return (
    <div className="grid-bg" style={{ paddingTop: '24px', paddingBottom: '80px' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <span className="pill-badge pill-blue" style={{ marginBottom: '12px' }}>
            <Users size={13} /> 1:1 MENTORSHIP &amp; MEMBERSHIPS
          </span>
          <h1 style={{ fontSize: 'clamp(30px, 5vw, 44px)', fontWeight: 800, marginBottom: '10px' }}>
            Learn directly from <span style={{ color: 'var(--primary)' }}>Industry Mentors</span>
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px', maxWidth: '560px', margin: '0 auto' }}>
            Book 1:1 code reviews, career guidance, and mock interviews with Sagar Stack mentors.
          </p>
          {message && (
            <div className="pill-badge pill-blue" style={{ marginTop: '14px' }}>
              {message}
            </div>
          )}
        </div>

        <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px' }}>Available Mentors</h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))',
            gap: '20px',
            marginBottom: '48px',
          }}
        >
          {(mentors.length > 0
            ? mentors
            : [
                {
                  id: 'm-1',
                  bio: 'Principal Full Stack Architect (.NET, Java, React, Microservices)',
                  skills: '.NET Core, Java Spring Boot, React, System Design',
                  hourlyRate: 0,
                },
              ]
          ).map((m) => (
            <div key={m.id} className="card" style={{ padding: '24px' }}>
              <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '8px' }}>
                Sagar Stack Mentor
              </h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                {m.bio}
              </p>
              <div style={{ fontSize: '12.5px', color: 'var(--primary)', marginBottom: '16px' }}>
                {m.skills}
              </div>
              <button onClick={() => bookSession(m.id)} className="btn-primary">
                <Calendar size={14} /> Book 1:1 Session
              </button>
            </div>
          ))}
        </div>

        {plans.length > 0 && (
          <>
            <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '16px' }}>
              Membership Plans
            </h2>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '20px',
              }}
            >
              {plans.map((p) => (
                <div key={p.id} className="card" style={{ padding: '24px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>{p.name}</h3>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--primary)', marginBottom: '10px' }}>
                    ₹{p.monthlyPrice}/mo
                  </div>
                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '16px' }}>
                    <CheckCircle2 size={14} /> {p.features}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
