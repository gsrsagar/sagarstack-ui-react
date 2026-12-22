import React, { useEffect, useState } from 'react';
import {
  Shield,
  LogOut,
  Plus,
  Trash2,
  BookOpen,
  AppWindow,
  Server,
  Calendar,
  Pencil,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { coursesApi, appsApi, eventsApi, coreApi } from '../api/services';

export default function AdminPage() {
  const { user, isAuthenticated, login, register, logout } = useAuth();
  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    email: '',
    password: '',
    fullName: '',
    role: 'ADMIN',
  });
  const [authError, setAuthError] = useState('');

  const [tab, setTab] = useState('courses');
  const [courses, setCourses] = useState([]);
  const [apps, setApps] = useState([]);
  const [events, setEvents] = useState([]);
  const [nodes, setNodes] = useState([]);
  const [feedback, setFeedback] = useState('');

  // Create Course form
  const [courseForm, setCourseForm] = useState({
    title: '',
    slug: '',
    description: '',
    price: 0,
    status: 'PUBLISHED',
    level: 'FRESHER',
  });

  // Create App form
  const [appForm, setAppForm] = useState({
    name: '',
    slug: '',
    description: '',
    version: '1.0.0',
    downloadUrl: '',
  });

  // Hierarchy quick-add
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [subjectTitle, setSubjectTitle] = useState('');

  // Edit modals
  const [editingCourse, setEditingCourse] = useState(null);
  const [editingApp, setEditingApp] = useState(null);

  const loadData = async () => {
    try {
      const [cRes, aRes, eRes, nRes] = await Promise.allSettled([
        coursesApi.getAll(),
        appsApi.getAll(),
        eventsApi.getAll(),
        coreApi.getHealthNodes(),
      ]);
      if (cRes.status === 'fulfilled' && Array.isArray(cRes.value.data)) {
        setCourses(cRes.value.data);
      }
      if (aRes.status === 'fulfilled' && Array.isArray(aRes.value.data)) {
        setApps(aRes.value.data);
      }
      if (eRes.status === 'fulfilled' && Array.isArray(eRes.value.data)) {
        setEvents(eRes.value.data);
      }
      if (nRes.status === 'fulfilled' && Array.isArray(nRes.value.data)) {
        setNodes(nRes.value.data);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadData();
    }
  }, [isAuthenticated]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'login') {
        await login(authForm.email, authForm.password);
      } else {
        await register(authForm);
      }
    } catch (err) {
      setAuthError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Authentication failed. Check credentials or backend.'
      );
    }
  };

  const handleCreateCourse = async (e) => {
    e.preventDefault();
    setFeedback('');
    try {
      await coursesApi.create({
        ...courseForm,
        slug:
          courseForm.slug ||
          courseForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      });
      setCourseForm({
        title: '',
        slug: '',
        description: '',
        price: 0,
        status: 'PUBLISHED',
        level: 'FRESHER',
      });
      setFeedback('Course created successfully!');
      loadData();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to create course.');
    }
  };

  const handleDeleteCourse = async (id) => {
    try {
      await coursesApi.delete(id);
      setFeedback('Course deleted.');
      loadData();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to delete course.');
    }
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!selectedCourseId || !subjectTitle) return;
    try {
      await coursesApi.addSubject(selectedCourseId, {
        title: subjectTitle,
        description: '',
        sortOrder: 1,
      });
      setSubjectTitle('');
      setFeedback('Subject added to course!');
      loadData();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to add subject.');
    }
  };

  const handleCreateApp = async (e) => {
    e.preventDefault();
    setFeedback('');
    try {
      await appsApi.create({
        ...appForm,
        slug:
          appForm.slug || appForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      });
      setAppForm({
        name: '',
        slug: '',
        description: '',
        version: '1.0.0',
        downloadUrl: '',
      });
      setFeedback('App created successfully!');
      loadData();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to create app.');
    }
  };

  const handleUpdateCourse = async (e) => {
    e.preventDefault();
    if (!editingCourse) return;
    setFeedback('');
    try {
      await coursesApi.update(editingCourse.id, {
        title: editingCourse.title,
        slug: editingCourse.slug,
        description: editingCourse.description,
        price: Number(editingCourse.price || 0),
        status: editingCourse.status || 'PUBLISHED',
        level: editingCourse.level || 'FRESHER',
      });
      setEditingCourse(null);
      setFeedback('Course updated successfully!');
      loadData();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to update course.');
    }
  };

  const handleUpdateApp = async (e) => {
    e.preventDefault();
    if (!editingApp) return;
    setFeedback('');
    try {
      await appsApi.update(editingApp.id, {
        name: editingApp.name,
        slug: editingApp.slug,
        description: editingApp.description,
        version: editingApp.version,
        downloadUrl: editingApp.downloadUrl,
      });
      setEditingApp(null);
      setFeedback('App updated successfully!');
      loadData();
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Failed to update app (check if PUT /api/v1/apps/{id} is enabled).');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="grid-bg" style={{ padding: '48px 24px 80px' }}>
        <div className="card" style={{ maxWidth: '440px', margin: '0 auto', padding: '32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '24px' }}>
            <div
              className="brand-icon"
              style={{ margin: '0 auto 12px', width: '48px', height: '48px' }}
            >
              <Shield size={22} />
            </div>
            <h1 style={{ fontSize: '22px', fontWeight: 800 }}>
              {authMode === 'login' ? 'Admin Login' : 'Admin Sign Up'}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
              Connected to <code>localhost:5000/api/v1/auth</code>
            </p>
          </div>

          <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
            <button
              type="button"
              onClick={() => setAuthMode('login')}
              className={authMode === 'login' ? 'btn-primary' : 'btn-secondary'}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('register')}
              className={authMode === 'register' ? 'btn-primary' : 'btn-secondary'}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {authMode === 'register' && (
              <input
                type="text"
                required
                placeholder="Full Name"
                value={authForm.fullName}
                onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                style={{
                  padding: '11px 14px',
                  borderRadius: '10px',
                  border: '1px solid var(--border-light)',
                  fontSize: '14px',
                }}
              />
            )}
            <input
              type="email"
              required
              placeholder="Email address"
              value={authForm.email}
              onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })}
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: '14px',
              }}
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={authForm.password}
              onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
              style={{
                padding: '11px 14px',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: '14px',
              }}
            />
            {authError && (
              <div className="pill-badge pill-red" style={{ justifyContent: 'center' }}>
                {authError}
              </div>
            )}
            <button type="submit" className="btn-primary" style={{ justifyContent: 'center', padding: '12px' }}>
              {authMode === 'login' ? 'Sign In' : 'Create Admin Account'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="grid-bg" style={{ paddingTop: '16px', paddingBottom: '80px' }}>
      <div className="container">
        <div
          className="card"
          style={{
            padding: '20px 24px',
            marginBottom: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: 800 }}>Sagar Stack Admin Portal</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Signed in as <strong>{user?.email}</strong> ({user?.role || 'ADMIN'})
            </p>
          </div>
          <button onClick={logout} className="btn-secondary">
            <LogOut size={14} /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px', flexWrap: 'wrap' }}>
          {[
            { id: 'courses', label: 'Courses CRUD', icon: <BookOpen size={15} /> },
            { id: 'apps', label: 'Apps CRUD', icon: <AppWindow size={15} /> },
            { id: 'events', label: 'Events', icon: <Calendar size={15} /> },
            { id: 'nodes', label: 'Service Nodes', icon: <Server size={15} /> },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={tab === t.id ? 'btn-primary' : 'btn-secondary'}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {feedback && (
          <div className="pill-badge pill-blue" style={{ marginBottom: '18px' }}>
            {feedback}
          </div>
        )}

        {tab === 'courses' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            <div className="card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px' }}>
                Create New Course
              </h2>
              <form onSubmit={handleCreateCourse} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  type="text"
                  required
                  placeholder="Course Title"
                  value={courseForm.title}
                  onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <input
                  type="text"
                  placeholder="Slug (auto-generated if empty)"
                  value={courseForm.slug}
                  onChange={(e) => setCourseForm({ ...courseForm, slug: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={courseForm.description}
                  onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <select
                  value={courseForm.level}
                  onChange={(e) => setCourseForm({ ...courseForm, level: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                >
                  <option value="FRESHER">FRESHER</option>
                  <option value="EXPERIENCED">EXPERIENCED</option>
                </select>
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                  <Plus size={15} /> Create Course
                </button>
              </form>

              <hr style={{ margin: '24px 0', border: 'none', borderTop: '1px solid var(--border-light)' }} />
              <h3 style={{ fontSize: '15px', fontWeight: 700, marginBottom: '12px' }}>
                Add Subject to Course
              </h3>
              <form onSubmit={handleAddSubject} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <select
                  value={selectedCourseId}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                >
                  <option value="">Select Course...</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  placeholder="Subject Title"
                  value={subjectTitle}
                  onChange={(e) => setSubjectTitle(e.target.value)}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <button type="submit" className="btn-secondary" style={{ justifyContent: 'center' }}>
                  <Plus size={14} /> Add Subject
                </button>
              </form>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px' }}>
                Registered Courses ({courses.length})
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {courses.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      padding: '12px 14px',
                      border: '1px solid var(--border-light)',
                      borderRadius: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14px' }}>{c.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {c.level} • {c.status}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button
                        onClick={() => setEditingCourse({ ...c })}
                        className="pill-badge pill-blue"
                        style={{ border: 'none' }}
                        title="Edit Course"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(c.id)}
                        className="pill-badge pill-red"
                        style={{ border: 'none' }}
                        title="Delete Course"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'apps' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '24px' }}>
            <div className="card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px' }}>
                Register New App
              </h2>
              <form onSubmit={handleCreateApp} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  type="text"
                  required
                  placeholder="App Name"
                  value={appForm.name}
                  onChange={(e) => setAppForm({ ...appForm, name: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <input
                  type="text"
                  placeholder="Version (e.g. 1.0.0)"
                  value={appForm.version}
                  onChange={(e) => setAppForm({ ...appForm, version: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <input
                  type="url"
                  placeholder="Download / App URL"
                  value={appForm.downloadUrl}
                  onChange={(e) => setAppForm({ ...appForm, downloadUrl: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={appForm.description}
                  onChange={(e) => setAppForm({ ...appForm, description: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <button type="submit" className="btn-primary" style={{ justifyContent: 'center' }}>
                  <Plus size={15} /> Create App
                </button>
              </form>
            </div>

            <div className="card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px' }}>
                Registered Apps ({apps.length})
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {apps.map((a) => (
                  <div
                    key={a.id}
                    style={{
                      padding: '12px 14px',
                      border: '1px solid var(--border-light)',
                      borderRadius: '12px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14px' }}>
                        {a.name} <span className="pill-badge pill-blue">v{a.version}</span>
                      </div>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                        {a.description}
                      </div>
                    </div>
                    <button
                      onClick={() => setEditingApp({ ...a })}
                      className="pill-badge pill-blue"
                      style={{ border: 'none', flexShrink: 0 }}
                      title="Edit App"
                    >
                      <Pencil size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'events' && (
          <div className="card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px' }}>
              Events ({events.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {events.map((ev) => (
                <div
                  key={ev.id}
                  style={{
                    padding: '12px 14px',
                    border: '1px solid var(--border-light)',
                    borderRadius: '12px',
                  }}
                >
                  <div style={{ fontWeight: 600 }}>{ev.title}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                    {ev.type} • Capacity: {ev.capacity}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'nodes' && (
          <div className="card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '16px' }}>
              Microservice Health Nodes ({nodes.length})
            </h2>
            <pre style={{ fontSize: '12.5px', overflowX: 'auto' }}>
              {JSON.stringify(nodes, null, 2)}
            </pre>
          </div>
        )}

        {/* Edit Course Modal */}
        {editingCourse && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 200,
              padding: '20px',
            }}
          >
            <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Edit Course</h3>
                <button
                  onClick={() => setEditingCourse(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)' }}
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleUpdateCourse} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  type="text"
                  required
                  placeholder="Course Title"
                  value={editingCourse.title || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, title: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <input
                  type="text"
                  placeholder="Slug"
                  value={editingCourse.slug || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, slug: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <textarea
                  rows={3}
                  placeholder="Description"
                  value={editingCourse.description || ''}
                  onChange={(e) => setEditingCourse({ ...editingCourse, description: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <select
                    value={editingCourse.level || 'FRESHER'}
                    onChange={(e) => setEditingCourse({ ...editingCourse, level: e.target.value })}
                    style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                  >
                    <option value="FRESHER">FRESHER</option>
                    <option value="EXPERIENCED">EXPERIENCED</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Price"
                    value={editingCourse.price ?? 0}
                    onChange={(e) => setEditingCourse({ ...editingCourse, price: e.target.value })}
                    style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                  <button type="button" onClick={() => setEditingCourse(null)} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit App Modal */}
        {editingApp && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(15, 23, 42, 0.5)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 200,
              padding: '20px',
            }}
          >
            <div className="card" style={{ width: '100%', maxWidth: '480px', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 700 }}>Edit App</h3>
                <button
                  onClick={() => setEditingApp(null)}
                  style={{ background: 'none', border: 'none', color: 'var(--text-muted)' }}
                >
                  <X size={18} />
                </button>
              </div>
              <form onSubmit={handleUpdateApp} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input
                  type="text"
                  required
                  placeholder="App Name"
                  value={editingApp.name || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, name: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <input
                  type="text"
                  placeholder="Version"
                  value={editingApp.version || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, version: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <input
                  type="url"
                  placeholder="Download / App URL"
                  value={editingApp.downloadUrl || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, downloadUrl: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <textarea
                  rows={3}
                  placeholder="Description"
                  value={editingApp.description || ''}
                  onChange={(e) => setEditingApp({ ...editingApp, description: e.target.value })}
                  style={{ padding: '10px 12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}
                />
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '8px' }}>
                  <button type="button" onClick={() => setEditingApp(null)} className="btn-secondary">
                    Cancel
                  </button>
                  <button type="submit" className="btn-primary">
                    Save Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
