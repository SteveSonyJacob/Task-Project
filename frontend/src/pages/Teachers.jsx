import { useState, useEffect, useCallback } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

function IconRefresh() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 4 23 10 17 10"/>
      <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/>
    </svg>
  );
}

function IconGraduationCap() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
    </svg>
  );
}

function IconBuilding() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="1" y="3" width="15" height="18"/>
      <path d="M16 8h4l3 3v9H16z"/>
      <path d="M5 7h1M5 11h1M5 15h1M10 7h1M10 11h1M10 15h1"/>
    </svg>
  );
}

function GenderBadge({ gender }) {
  const lower = (gender || '').toLowerCase();
  const cls = lower === 'male' ? 'badge-male' : lower === 'female' ? 'badge-female' : 'badge-other';
  return <span className={`cell-badge ${cls}`}>{gender || '—'}</span>;
}

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchTeachers = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const data = await api.getTeachers();
      setTeachers(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.status === 401) {
        localStorage.removeItem('token');
        navigate('/login', { replace: true });
      } else {
        setError(err.message || 'Failed to load teachers.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigate]);

  useEffect(() => { fetchTeachers(); }, [fetchTeachers]);

  // Get unique universities for stat
  const universities = [...new Set(teachers.map(t => t.university_name).filter(Boolean))];

  const headerActions = (
    <button
      className={`refresh-btn ${refreshing ? 'spinning' : ''}`}
      onClick={() => fetchTeachers(true)}
      disabled={refreshing || loading}
    >
      <IconRefresh />
      {refreshing ? 'Refreshing...' : 'Refresh'}
    </button>
  );

  return (
    <DashboardLayout
      title="Teachers"
      subtitle="Faculty members across all institutions"
      headerActions={headerActions}
    >
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon"><IconGraduationCap /></div>
          <div className="stat-value">{loading ? '—' : teachers.length}</div>
          <div className="stat-label">Total Faculty</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon"><IconBuilding /></div>
          <div className="stat-value">{loading ? '—' : universities.length}</div>
          <div className="stat-label">Universities</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22, color: 'var(--accent-light)' }}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
          </div>
          <div className="stat-value">
            {loading ? '—' : teachers.length > 0
              ? Math.min(...teachers.map(t => t.year_joined || 9999))
              : '—'}
          </div>
          <div className="stat-label">Earliest Joined</div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <span className="table-title">Faculty Registry</span>
          {!loading && (
            <span className="table-count">{teachers.length} records</span>
          )}
        </div>

        {loading && (
          <div className="loading-wrapper">
            <div className="spinner" />
            <span className="loading-text">Loading faculty data...</span>
          </div>
        )}

        {!loading && error && (
          <div className="error-page">
            <div className="error-page-icon">⚠️</div>
            <h2>Failed to load teachers</h2>
            <p>{error}</p>
            <button className="btn btn-ghost" onClick={() => fetchTeachers()}>Try again</button>
          </div>
        )}

        {!loading && !error && teachers.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon"><IconGraduationCap /></div>
            <h3>No teachers found</h3>
            <p>Faculty members will appear here once registered.</p>
          </div>
        )}

        {!loading && !error && teachers.length > 0 && (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>User ID</th>
                  <th>University</th>
                  <th>Gender</th>
                  <th>Year Joined</th>
                </tr>
              </thead>
              <tbody>
                {teachers.map(teacher => (
                  <tr key={teacher.id}>
                    <td><span className="cell-id">#{teacher.id}</span></td>
                    <td><span className="cell-id">U{teacher.user_id}</span></td>
                    <td>
                      <div className="avatar-cell">
                        <div className="table-avatar" style={{ borderRadius: '8px', background: 'rgba(99,102,241,0.15)', color: 'var(--accent-light)', fontSize: '0.6rem' }}>
                          {(teacher.university_name || '?')[0].toUpperCase()}
                        </div>
                        <span className="cell-name">{teacher.university_name || '—'}</span>
                      </div>
                    </td>
                    <td><GenderBadge gender={teacher.gender} /></td>
                    <td><span className="cell-year">{teacher.year_joined || '—'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
