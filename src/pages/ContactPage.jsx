import React, { useState } from 'react';
import { MessageCircle, Play, Camera, Mail, ArrowUpRight, Send } from 'lucide-react';
import { coreApi } from '../api/services';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      await coreApi.submitContact(form);
      setStatus({ type: 'success', text: 'Message sent! We will get back to you soon.' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || 'Could not send message. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid-bg" style={{ paddingTop: '24px', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '940px' }}>
        <div style={{ textAlign: 'center', marginBottom: '36px' }}>
          <h1 style={{ fontSize: 'clamp(32px, 5vw, 44px)', fontWeight: 800, marginBottom: '10px' }}>
            Let&apos;s connect.
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '15px' }}>
            Follow on YouTube &amp; Instagram for daily content.
          </p>
        </div>

        {/* Social Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '18px',
            marginBottom: '28px',
          }}
        >
          {[
            {
              title: 'WhatsApp Community',
              handle: 'Community',
              url: 'https://whatsapp.com/channel',
              icon: <MessageCircle size={20} />,
            },
            {
              title: 'YouTube',
              handle: '@SagarStack',
              url: 'https://youtube.com/@SagarStack',
              icon: <Play size={20} />,
            },
            {
              title: 'Instagram',
              handle: '@sagar_stack',
              url: 'https://instagram.com/sagar_stack',
              icon: <Camera size={20} />,
            },
          ].map((soc) => (
            <a
              key={soc.title}
              href={soc.url}
              target="_blank"
              rel="noreferrer"
              className="card"
              style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}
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
                  {soc.icon}
                </div>
                <ArrowUpRight size={16} color="var(--text-muted)" />
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '15.5px', marginBottom: '2px' }}>
                  {soc.title}
                </div>
                <div style={{ fontSize: '13px', color: 'var(--primary)' }}>{soc.handle}</div>
              </div>
            </a>
          ))}
        </div>

        {/* Collab Banner */}
        <div
          className="card"
          style={{
            padding: '28px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #eef6ff 0%, #f5f3ff 100%)',
            marginBottom: '28px',
          }}
        >
          <Mail size={22} color="var(--primary)" style={{ marginBottom: '8px' }} />
          <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>
            Have a collab idea or query?
          </h3>
          <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Drop a message below or in the WhatsApp community — we read every one.
          </p>

          <form
            onSubmit={handleSubmit}
            style={{
              maxWidth: '560px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              textAlign: 'left',
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                style={{
                  padding: '11px 14px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-light)',
                  fontSize: '14px',
                }}
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                style={{
                  padding: '11px 14px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-light)',
                  fontSize: '14px',
                }}
              />
            </div>
            <input
              type="text"
              required
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: '14px',
              }}
            />
            <textarea
              required
              rows={3}
              placeholder="Your message..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: '14px',
                resize: 'vertical',
              }}
            />
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary"
              style={{ alignSelf: 'center', padding: '11px 24px' }}
            >
              <Send size={14} /> {submitting ? 'Sending...' : 'Send Message'}
            </button>
            {status && (
              <div
                className={`pill-badge ${status.type === 'success' ? 'pill-green' : 'pill-red'}`}
                style={{ alignSelf: 'center', marginTop: '6px' }}
              >
                {status.text}
              </div>
            )}
          </form>
        </div>

        {/* Keep Building CTA */}
        <div
          className="card"
          style={{
            padding: '28px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            background: 'linear-gradient(135deg, #f0f7ff, #e6f0fd)',
          }}
        >
          <div>
            <span className="pill-badge pill-blue" style={{ fontSize: '10.5px', marginBottom: '10px' }}>
              KEEP BUILDING
            </span>
            <h2 style={{ fontSize: '22px', fontWeight: 800 }}>Ship your next big thing with us.</h2>
          </div>
          <a
            href="https://whatsapp.com/channel"
            target="_blank"
            rel="noreferrer"
            className="btn-primary"
          >
            Join Community <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}
