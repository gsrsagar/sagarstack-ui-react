import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Folder,
  Play,
  FileText,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Code2,
  Download,
} from 'lucide-react';
import { coursesApi } from '../api/services';
import { mockCourses } from '../data/mockData';

export default function CourseDetailPage() {
  const { id } = useParams();
  const [course, setCourse] = useState(
    () => mockCourses.find((c) => c.id === id) || mockCourses[0]
  );
  const [openSubjects, setOpenSubjects] = useState({});
  const [openModules, setOpenModules] = useState({});

  useEffect(() => {
    let mounted = true;
    coursesApi
      .getById(id)
      .then((res) => {
        if (mounted && res.data) {
          setCourse(res.data);
        }
      })
      .catch(() => {
        const fallback = mockCourses.find((c) => c.id === id);
        if (mounted && fallback) setCourse(fallback);
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  const toggleSubject = (subId) => {
    setOpenSubjects((prev) => ({ ...prev, [subId]: !prev[subId] }));
  };

  const toggleModule = (modId) => {
    setOpenModules((prev) => ({ ...prev, [modId]: !prev[modId] }));
  };

  const getStatusBadge = (status) => {
    if (status === 'COMPLETED') return { label: 'Done', cls: 'pill-blue' };
    if (status === 'RESERVED') return { label: 'Reserved', cls: 'pill-orange' };
    return { label: 'Pending', cls: 'pill-yellow' };
  };

  const subjects = course?.subjects || [];

  return (
    <div className="grid-bg" style={{ paddingBottom: '80px', paddingTop: '12px' }}>
      <div className="container" style={{ maxWidth: '980px' }}>
        <Link
          to="/courses"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '13.5px',
            color: 'var(--text-muted)',
            marginBottom: '20px',
          }}
        >
          <ArrowLeft size={14} /> Courses &gt;{' '}
          <strong style={{ color: 'var(--text-dark)' }}>{course?.title}</strong>
        </Link>

        {/* Course Header Card */}
        <div className="card" style={{ padding: '28px', marginBottom: '36px' }}>
          <div style={{ display: 'flex', gap: '24px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '20px' }}>
            <div
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '18px',
                background: 'linear-gradient(135deg, #0f172a, #1e3a8a)',
                color: '#fff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px',
                textAlign: 'center',
                fontWeight: 800,
                fontSize: '13px',
              }}
            >
              <span style={{ color: '#60a5fa', fontSize: '10px', marginBottom: '4px' }}>
                FREE 90 DAYS
              </span>
              {course?.level || 'FULL STACK'}
            </div>

            <div style={{ flex: 1, minWidth: '260px' }}>
              <h1 style={{ fontSize: '26px', fontWeight: 800, marginBottom: '8px' }}>
                {course?.title}
              </h1>
              <p style={{ color: 'var(--text-muted)', fontSize: '14.5px', marginBottom: '14px' }}>
                {course?.description}
              </p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <span className="pill-badge pill-red">
                  <Play size={14} /> YouTube Playlist
                </span>
                <span className="pill-badge pill-orange">
                  <FileText size={14} /> Syllabus
                </span>
                <span className="pill-badge pill-blue">
                  <Folder size={14} /> Resources ({course?.resourceCount || 1})
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              background: '#f8fbff',
              border: '1px solid var(--border-light)',
              borderRadius: '12px',
              padding: '12px 16px',
              display: 'flex',
              gap: '24px',
              flexWrap: 'wrap',
              fontSize: '13px',
              color: 'var(--text-muted)',
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <BookOpen size={15} color="var(--primary)" /> {subjects.length || course?.subjectCount || 0} Subjects
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <GraduationCap size={15} color="var(--primary)" /> Telugu Tech Mentorship
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <Folder size={15} color="var(--primary)" /> {course?.resourceCount || 1} Downloadable Resource Files
            </span>
          </div>
        </div>

        {/* Course Curriculum */}
        <h2 style={{ fontSize: '20px', fontWeight: 800, marginBottom: '18px' }}>
          Course Curriculum
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {subjects.length === 0 ? (
            <div className="card" style={{ padding: '28px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No subjects added yet. Add subjects and modules from the Admin Portal.
            </div>
          ) : (
            subjects.map((sub) => {
              const isOpen = !!openSubjects[sub.id];
              const mods = sub.modules || [];
              const completedCount = mods.filter((m) => m.status === 'COMPLETED').length;

              return (
                <div key={sub.id} className="card" style={{ overflow: 'hidden' }}>
                  <button
                    onClick={() => toggleSubject(sub.id)}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: '18px 22px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                      <BookOpen size={17} color="var(--primary)" />
                      <span style={{ fontWeight: 700, fontSize: '15.5px' }}>{sub.title}</span>
                      <span style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                        {completedCount}/{mods.length}
                      </span>
                      <span className="pill-badge pill-blue" style={{ fontSize: '11.5px' }}>
                        <CheckCircle2 size={12} /> Completed
                      </span>
                    </div>
                    {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>

                  {isOpen && (
                    <div
                      style={{
                        borderTop: '1px solid var(--border-light)',
                        padding: '16px 22px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px',
                        background: '#fbfdff',
                      }}
                    >
                      {mods.map((mod, idx) => {
                        const modOpen = !!openModules[mod.id];
                        const statusInfo = getStatusBadge(mod.status);
                        return (
                          <div
                            key={mod.id}
                            style={{
                              background: '#fff',
                              border: '1px solid var(--border-light)',
                              borderRadius: '14px',
                              overflow: 'hidden',
                            }}
                          >
                            <button
                              onClick={() => toggleModule(mod.id)}
                              style={{
                                width: '100%',
                                background: 'transparent',
                                border: 'none',
                                padding: '14px 18px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                textAlign: 'left',
                              }}
                            >
                              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                                <span
                                  style={{
                                    width: '28px',
                                    height: '28px',
                                    borderRadius: '8px',
                                    background: 'var(--primary)',
                                    color: '#fff',
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontWeight: 700,
                                    fontSize: '12.5px',
                                  }}
                                >
                                  {idx + 1}
                                </span>
                                <span style={{ fontWeight: 600, fontSize: '14.5px' }}>{mod.title}</span>
                                <span
                                  className={`pill-badge ${
                                    mod.level === 'EXPERIENCED' ? 'pill-orange' : 'pill-blue'
                                  }`}
                                  style={{ fontSize: '11px' }}
                                >
                                  {mod.level === 'EXPERIENCED' ? 'Experience Level' : 'Fresher Level'}
                                </span>
                                <span className={`pill-badge ${statusInfo.cls}`} style={{ fontSize: '11px' }}>
                                  <CheckCircle2 size={11} /> {statusInfo.label}
                                </span>
                              </div>
                              {modOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            </button>

                            {modOpen && (
                              <div
                                style={{
                                  borderTop: '1px solid var(--border-light)',
                                  padding: '16px 20px',
                                }}
                              >
                                {mod.description && (
                                  <p
                                    style={{
                                      fontSize: '13.5px',
                                      color: 'var(--text-muted)',
                                      marginBottom: '16px',
                                      lineHeight: 1.5,
                                    }}
                                  >
                                    {mod.description}
                                  </p>
                                )}

                                {mod.topics && mod.topics.length > 0 && (
                                  <div style={{ marginBottom: '16px' }}>
                                    <div
                                      style={{
                                        fontSize: '11px',
                                        fontWeight: 700,
                                        letterSpacing: '0.08em',
                                        color: 'var(--text-muted)',
                                        marginBottom: '10px',
                                      }}
                                    >
                                      TOPIC OUTLINE
                                    </div>
                                    <div
                                      style={{
                                        background: '#f8fbff',
                                        border: '1px solid var(--border-light)',
                                        borderRadius: '12px',
                                        padding: '14px 18px',
                                        display: 'flex',
                                        flexDirection: 'column',
                                        gap: '8px',
                                      }}
                                    >
                                      {mod.topics.map((t) => (
                                        <div
                                          key={t.id}
                                          style={{
                                            fontSize: '13.5px',
                                            color: 'var(--text-muted)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '8px',
                                          }}
                                        >
                                          <span style={{ color: 'var(--primary)' }}>•</span> {t.title}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                  {(mod.links || []).map((lnk) => (
                                    <a
                                      key={lnk.id}
                                      href={lnk.url}
                                      target="_blank"
                                      rel="noreferrer"
                                      className={
                                        lnk.type === 'GITHUB' ? 'btn-primary' : 'pill-badge pill-red'
                                      }
                                      style={
                                        lnk.type === 'GITHUB'
                                          ? { background: '#1e293b', padding: '7px 14px', fontSize: '12.5px' }
                                          : { padding: '7px 14px', fontSize: '12.5px' }
                                      }
                                    >
                                      {lnk.type === 'GITHUB' ? <Code2 size={13} /> : <Play size={13} />}
                                      {lnk.title}
                                    </a>
                                  ))}
                                  <button
                                    className="pill-badge pill-blue"
                                    style={{ border: 'none', padding: '7px 14px', fontSize: '12.5px' }}
                                  >
                                    <Download size={13} /> Module Notes.pdf
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
