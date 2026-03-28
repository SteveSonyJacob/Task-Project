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

function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
      <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  );
}

function IconAlert() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  );
}

function getInitials(first, last) {
  return `${(first || '')[0] || ''}${(last || '')[0] || ''}`.toUpperCase();
}

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  const fetchUsers = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError('');
    try {
      const data = await api.getUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.status === 401) {
        localStorage.removeItem('token');
        navigate('/login', { replace: true });
      } else {
        setError(err.message || 'Failed to load users.');
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [navigate]);

  useEffect(() => { fetchUsers(); }, [fetchUsers]);

  const headerActions = (
    <button
      className={`refresh-btn ${refreshing ? 'spinning' : ''}`}
      onClick={() => fetchUsers(true)}
      disabled={refreshing || loading}
    >
      <IconRefresh />
      {refreshing ? 'Refreshing...' : 'Refresh'}
    </button>
  );

  return (
    <DashboardLayout
      title="Users"
      subtitle="All registered accounts in the system"
      headerActions={headerActions}
    >
      <div className="stats-row">
        <div className="stat-card">
          <div className="stat-icon"><IconUsers /></div>
          <div className="stat-value">{loading ? '—' : users.length}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 22, height: 22, color: 'var(--accent-light)' }}>
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.56C1.61 2.46 2.46 1.5 3.57 1.5h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>
          </div>
          <div className="stat-value">{loading ? '—' : users.length}</div>
          <div className="stat-label">Active Accounts</div>
        </div>
      </div>

      <div className="table-card">
        <div className="table-header">
          <span className="table-title">User Directory</span>
          {!loading && (
            <span className="table-count">{users.length} records</span>
          )}
        </div>

        {loading && (
          <div className="loading-wrapper">
            <div className="spinner" />
            <span className="loading-text">Loading users...</span>
          </div>
        )}

        {!loading && error && (
          <div className="error-page">
            <div className="error-page-icon">⚠️</div>
            <h2>Failed to load users</h2>
            <p>{error}</p>
            <button className="btn btn-ghost" onClick={() => fetchUsers()}>Try again</button>
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon"><IconUsers /></div>
            <h3>No users found</h3>
            <p>Users will appear here once registered.</p>
          </div>
        )}

        {!loading && !error && users.length > 0 && (
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map(user => (
                  <tr key={user.id}>
                    <td><span className="cell-id">#{user.id}</span></td>
                    <td>
                      <div className="avatar-cell">
                        <div className="table-avatar">
                          {getInitials(user.first_name, user.last_name)}
                        </div>
                        <span className="cell-name">
                          {user.first_name} {user.last_name}
                        </span>
                      </div>
                    </td>
                    <td><span className="cell-email">{user.email}</span></td>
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
