import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Folder, GraduationCap, Play, FileText, ChevronRight, Sparkles } from 'lucide-react';
import { coursesApi } from '../api/services';
import { mockCourses } from '../data/mockData';

export default function CoursesPage() {
  const [courses, setCourses] = useState(mockCourses);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('Live coding');

  useEffect(() => {
    let mounted = true;
    coursesApi
      .getAll()
      .then((res) => {
        if (mounted && Array.isArray(res.data) && res.data.length > 0) {
          setCourses(res.data);
        }
      })
      .catch(() => {
        // Fallback to mockCourses if backend is unreachable
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filters = ['Live coding', 'Recorded sessions', 'Real projects', 'Mentor support'];
  const tags = [
    'Frontend',
    'Backend',
    'QA Automation',
    'System Design',
    'DSA',
    'AI Tools',
    'Cloud',
    'Full Stack',
  ];

  return (
    <div className="grid-bg" style={{ paddingBottom: '60px' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', padding: '36px 24px 28px' }}>
        <span className="pill-badge pill-blue" style={{ marginBottom: '16px' }}>
          <Sparkles size={13} /> LIVE • TELUGU • INDUSTRY-GRADE
        </span>
        <h1
          style={{
            fontSize: 'clamp(32px, 5vw, 48px)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            marginBottom: '14px',
          }}
        >
          Live Telugu Tech <span style={{ color: 'var(--primary)' }}>Courses</span>
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '15.5px', maxWidth: '580px', margin: '0 auto 24px' }}>
          Real-world skills. Live coding. Industry-ready training — taught the way real teams build
          software.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '10px' }}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={activeFilter === f ? 'pill-badge pill-blue' : 'btn-secondary'}
              style={{ padding: '7px 16px', fontSize: '12.5px', border: activeFilter === f ? '1px solid #bfdbfe' : undefined }}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Tech Tags Strip */}
      <div
        style={{
          background: 'rgba(255,255,255,0.7)',
          borderTop: '1px solid var(--border-light)',
          borderBottom: '1px solid var(--border-light)',
          padding: '12px 0',
          marginBottom: '40px',
          overflowX: 'auto',
        }}
      >
        <div
          className="container"
          style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}
        >
          {tags.map((tag) => (
            <span
              key={tag}
              className="pill-badge"
              style={{ background: '#fff', border: '1px solid var(--border-light)', color: 'var(--text-dark)' }}
            >
              <span style={{ color: 'var(--primary)' }}>●</span> {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Courses Grid */}
      <div className="container">
        {loading && (
          <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '20px' }}>
            Syncing courses with Sagar Stack API...
          </p>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(460px, 1fr))',
            gap: '24px',
          }}
        >
          {courses.map((course) => {
            const subjectCount = course.subjects?.length || course.subjectCount || 0;
            const resourceCount = course.resourceCount || 1;
            return (
              <div key={course.id} className="card" style={{ padding: '24px' }}>
                <div style={{ display: 'flex', gap: '18px', marginBottom: '18px' }}>
                  <div
                    style={{
                      width: '88px',
                      height: '88px',
                      borderRadius: '14px',
                      background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
                      color: '#fff',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      padding: '8px',
                      textAlign: 'center',
                      fontSize: '11px',
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ color: '#60a5fa', fontSize: '10px' }}>FREE 90 DAYS</span>
                    <span>{course.level || 'FULL STACK'}</span>
                  </div>
                  <div>
                    <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '6px', lineHeight: 1.3 }}>
                      {course.title}
                    </h3>
                    <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      {course.description}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  <span className="pill-badge pill-red" style={{ fontSize: '12px' }}>
                    <Play size={13} /> YouTube Playlist
                  </span>
                  <span className="pill-badge pill-orange" style={{ fontSize: '12px' }}>
                    <FileText size={13} /> Syllabus
                  </span>
                </div>

                <div
                  style={{
                    background: '#f8fbff',
                    border: '1px solid var(--border-light)',
                    borderRadius: '12px',
                    padding: '10px 14px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    fontSize: '12.5px',
                    color: 'var(--text-muted)',
                    marginBottom: '18px',
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <BookOpen size={14} color="var(--primary)" /> {subjectCount} Subjects
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <GraduationCap size={14} color="var(--primary)" /> Telugu Tech
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Folder size={14} color="var(--primary)" /> {resourceCount} Resources
                  </span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button className="btn-secondary" style={{ padding: '8px 14px', fontSize: '12.5px' }}>
                    <Folder size={14} /> Resources ({resourceCount})
                  </button>
                  <Link to={`/courses/${course.id}`} className="btn-primary">
                    Visit Course <ChevronRight size={15} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
