import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { CheckCircle, Clock, ListTodo, BarChart2, Plus, ArrowRight, TrendingUp } from 'lucide-react';

const StatCard = ({ label, value, icon: Icon, color, bg }) => (
  <div style={{
    background: '#fff', borderRadius: '16px', padding: '20px 24px',
    border: '1.5px solid #f1f5f9',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    display: 'flex', alignItems: 'center', gap: '16px',
  }}>
    <div style={{ width: 48, height: 48, borderRadius: '14px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <Icon size={22} color={color} />
    </div>
    <div>
      <div style={{ fontSize: 26, fontWeight: 800, color: '#1e293b' }}>{value}</div>
      <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{label}</div>
    </div>
  </div>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, tasksRes] = await Promise.all([
          api.get('/tasks/stats'),
          api.get('/tasks?sortBy=createdAt&order=desc'),
        ]);
        setStats(statsRes.data);
        setRecentTasks(tasksRes.data.slice(0, 5));
      } catch (err) {
        console.error('Dashboard fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const completionRate = stats && stats.total > 0
    ? Math.round((stats.completed / stats.total) * 100)
    : 0;

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ width: 40, height: 40, border: '3px solid #e2e8f0', borderTopColor: '#6366f1', borderRadius: '50%', margin: '0 auto 12px', animation: 'spin 0.8s linear infinite' }} />
          <p style={{ color: '#94a3b8', fontSize: 14 }}>Loading your dashboard...</p>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b' }}>
          {greeting()}, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color: '#64748b', fontSize: 14, marginTop: 4 }}>
          Here's what's happening with your tasks today.
        </p>
      </div>

      {/* Stats grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '28px' }}>
        <StatCard label="Total Tasks" value={stats?.total || 0} icon={BarChart2} color="#6366f1" bg="#e0e7ff" />
        <StatCard label="To Do" value={stats?.todo || 0} icon={ListTodo} color="#f59e0b" bg="#fef3c7" />
        <StatCard label="In Progress" value={stats?.inProgress || 0} icon={Clock} color="#3b82f6" bg="#dbeafe" />
        <StatCard label="Completed" value={stats?.completed || 0} icon={CheckCircle} color="#10b981" bg="#d1fae5" />
      </div>

      {/* Completion rate + recent tasks */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)', gap: '20px' }}>

        {/* Completion card */}
        <div style={{ background: '#fff', borderRadius: '20px', padding: '28px', border: '1.5px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <TrendingUp size={18} color="#6366f1" />
            <span style={{ fontWeight: 700, color: '#1e293b', fontSize: 15 }}>Progress</span>
          </div>

          <div style={{ textAlign: 'center', marginBottom: 20 }}>
            <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto' }}>
              <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f1f5f9" strokeWidth="10" />
                <circle
                  cx="60" cy="60" r="50" fill="none" stroke="#6366f1" strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 50}`}
                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - completionRate / 100)}`}
                  transform="rotate(-90 60 60)"
                  style={{ transition: 'stroke-dashoffset 0.6s ease' }}
                />
              </svg>
              <div style={{
                position: 'absolute', inset: 0, display: 'flex',
                flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
              }}>
                <span style={{ fontSize: 24, fontWeight: 800, color: '#1e293b' }}>{completionRate}%</span>
                <span style={{ fontSize: 11, color: '#94a3b8' }}>done</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { label: 'To Do', value: stats?.todo || 0, color: '#f59e0b', bg: '#fef3c7' },
              { label: 'In Progress', value: stats?.inProgress || 0, color: '#3b82f6', bg: '#dbeafe' },
              { label: 'Completed', value: stats?.completed || 0, color: '#10b981', bg: '#d1fae5' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: item.color }} />
                  <span style={{ fontSize: 13, color: '#64748b' }}>{item.label}</span>
                </div>
                <span style={{ fontSize: 13, fontWeight: 700, color: item.color, background: item.bg, padding: '2px 8px', borderRadius: 20 }}>
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent tasks */}
        <div style={{ background: '#fff', borderRadius: '20px', padding: '28px', border: '1.5px solid #f1f5f9', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <span style={{ fontWeight: 700, color: '#1e293b', fontSize: 15 }}>Recent Tasks</span>
            <button
              onClick={() => navigate('/tasks')}
              style={{ display: 'flex', alignItems: 'center', gap: 4, background: 'none', border: 'none', color: '#6366f1', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}
            >
              View all <ArrowRight size={14} />
            </button>
          </div>

          {recentTasks.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#94a3b8' }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>📭</div>
              <p style={{ fontSize: 14 }}>No tasks yet</p>
              <button
                onClick={() => navigate('/tasks')}
                style={{
                  marginTop: 12, padding: '8px 16px', borderRadius: 8, border: 'none',
                  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)', color: '#fff',
                  fontWeight: 600, fontSize: 13, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 6,
                }}
              >
                <Plus size={14} /> Create your first task
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {recentTasks.map(task => (
                <div key={task._id} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                  borderRadius: '12px', background: '#f8fafc', border: '1px solid #f1f5f9',
                }}>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                    background: task.priority === 'high' ? '#ef4444' : task.priority === 'medium' ? '#f59e0b' : '#10b981',
                  }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontWeight: 600, fontSize: 13, color: '#1e293b',
                      whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                      textDecoration: task.status === 'completed' ? 'line-through' : 'none',
                      opacity: task.status === 'completed' ? 0.5 : 1,
                    }}>
                      {task.title}
                    </div>
                    <div style={{ fontSize: 11, color: '#94a3b8', textTransform: 'capitalize', marginTop: 2 }}>
                      {task.category} · {task.status.replace('-', ' ')}
                    </div>
                  </div>
                  <span style={{
                    fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20, flexShrink: 0,
                    background: task.status === 'completed' ? '#d1fae5' : task.status === 'in-progress' ? '#dbeafe' : '#f1f5f9',
                    color: task.status === 'completed' ? '#10b981' : task.status === 'in-progress' ? '#3b82f6' : '#64748b',
                  }}>
                    {task.status.replace('-', ' ')}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          div[style*="gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)'"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;
