import React from 'react';

const aboutCards = [
  {
    num: '01',
    title: 'Our Mission',
    text: 'Make industry-ready engineers out of every motivated learner in Telugu — undergraduates, freshers, career-gap aspirants, switchers and NON-IT crossovers.',
  },
  {
    num: '02',
    title: 'Our Approach',
    text: 'Live, hands-on coding (Mon–Fri). Weekend live webinars. Recordings on YouTube & Instagram. Zero fluff. Only what teams actually use.',
  },
  {
    num: '03',
    title: 'What we teach',
    text: '.NET, Java, MERN, Python Full Stack. Angular / React / Vue. Selenium + Java automation. Playwright automation. Interview preparation.',
  },
  {
    num: '04',
    title: 'Why Bharat',
    text: 'Skills + sanskaar. We share the Vedas, Bhagavad Gita and Bharatiya values as a dedicated seva for Akhand Bharat, alongside every line of code.',
  },
];

export default function AboutPage() {
  return (
    <div className="grid-bg" style={{ paddingTop: '24px', paddingBottom: '80px' }}>
      <div className="container" style={{ maxWidth: '920px' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '48px' }}>
          <div
            className="card"
            style={{
              width: '136px',
              height: '136px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '26px',
            }}
          >
            <div
              className="brand-icon"
              style={{ width: '74px', height: '74px', fontSize: '38px', borderRadius: '18px' }}
            >
              S
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '22px',
          }}
        >
          {aboutCards.map((item) => (
            <div key={item.num} className="card" style={{ padding: '28px' }}>
              <span className="pill-badge pill-blue" style={{ marginBottom: '16px' }}>
                {item.num}
              </span>
              <h2 style={{ fontSize: '19px', fontWeight: 700, marginBottom: '10px' }}>
                {item.title}
              </h2>
              <p style={{ fontSize: '14.5px', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
