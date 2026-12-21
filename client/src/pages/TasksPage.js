import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import { Plus, Search, SlidersHorizontal, X } from 'lucide-react';

const FILTERS = {
  status: ['', 'todo', 'in-progress', 'completed'],
  priority: ['', 'low', 'medium', 'high'],
  category: ['', 'work', 'personal', 'health', 'learning', 'other'],
};

const FilterButton = ({ options, value, onChange, label }) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    style={{
      padding: '8px 12px', border: '1.5px solid #e2e8f0', borderRadius: '10px',
      fontSize: '13px', color: value ? '#6366f1' : '#64748b',
      background: value ? '#e0e7ff' : '#fff', cursor: 'pointer', outline: 'none',
      fontWeight: value ? 600 : 400, borderColor: value ? '#6366f1' : '#e2e8f0',
    }}
  >
    <option value="">{label}</option>
    {options.slice(1).map(o => (
      <option key={o} value={o} style={{ textTransform: 'capitalize' }}>
        {o.replace('-', ' ')}
      </option>
    ))}
  </select>
);

const TasksPage = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({ status: '', priority: '', category: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filters.status) params.append('status', filters.status);
      if (filters.priority) params.append('priority', filters.priority);
      if (filters.category) params.append('category', filters.category);

      const { data } = await api.get(`/tasks?${params}`);
      setTasks(data);
    } catch (err) {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  const handleCreate = async (formData) => {
    const { data } = await api.post('/tasks', formData);
    setTasks((prev) => [data, ...prev]);
    toast.success('Task created! ✅');
  };

  const handleUpdate = async (formData) => {
    const { data } = await api.put(`/tasks/${editingTask._id}`, formData);
    setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
    toast.success('Task updated!');
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      toast.success('Task deleted');
      setDeleteConfirm(null);
    } catch {
      toast.error('Failed to delete task');
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, { status: newStatus });
      setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
      toast.success(newStatus === 'completed' ? '🎉 Task completed!' : 'Task started!');
    } catch {
      toast.error('Failed to update status');
    }
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setModalOpen(true);
  };

  const openCreate = () => {
    setEditingTask(null);
    setModalOpen(true);
  };

  const filteredTasks = tasks.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) ||
    t.description?.toLowerCase().includes(search.toLowerCase())
  );

  const hasActiveFilters = filters.status || filters.priority || filters.category;
  const clearFilters = () => setFilters({ status: '', priority: '', category: '' });

  return (
    <div className="fade-in">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24, flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 800, color: '#1e293b' }}>My Tasks</h1>
          <p style={{ color: '#64748b', fontSize: 14, marginTop: 3 }}>
            {filteredTasks.length} task{filteredTasks.length !== 1 ? 's' : ''}
            {hasActiveFilters ? ' (filtered)' : ''}
          </p>
        </div>
        <button
          onClick={openCreate}
          style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '10px 18px', borderRadius: '12px', border: 'none',
            background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
            color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
            boxShadow: '0 4px 15px rgba(99,102,241,0.35)',
            transition: 'transform 0.15s ease, box-shadow 0.15s ease',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(99,102,241,0.45)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 15px rgba(99,102,241,0.35)'; }}
        >
          <Plus size={18} /> New Task
        </button>
      </div>

      {/* Search + Filters */}
      <div style={{ background: '#fff', borderRadius: '14px', padding: '16px', border: '1.5px solid #f1f5f9', marginBottom: 20, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
        {/* Search */}
        <div style={{ position: 'relative', marginBottom: 12 }}>
          <Search size={16} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            style={{
              width: '100%', padding: '10px 14px 10px 42px',
              border: '1.5px solid #e2e8f0', borderRadius: '10px',
              fontSize: '14px', color: '#1e293b', background: '#f8fafc', outline: 'none',
            }}
            onFocus={(e) => { e.target.style.borderColor = '#6366f1'; e.target.style.background = '#fff'; }}
            onBlur={(e) => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8fafc'; }}
          />
          {search && (
            <button onClick={() => setSearch('')} style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}>
              <X size={15} />
            </button>
          )}
        </div>

        {/* Filters */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <SlidersHorizontal size={15} color="#94a3b8" />
          <FilterButton options={FILTERS.status} value={filters.status} onChange={(v) => setFilters(f => ({ ...f, status: v }))} label="All Status" />
          <FilterButton options={FILTERS.priority} value={filters.priority} onChange={(v) => setFilters(f => ({ ...f, priority: v }))} label="All Priority" />
          <FilterButton options={FILTERS.category} value={filters.category} onChange={(v) => setFilters(f => ({ ...f, category: v }))} label="All Category" />
          {hasActiveFilters && (
            <button onClick={clearFilters} style={{ padding: '8px 12px', border: '1.5px solid #fecaca', borderRadius: '10px', background: '#fef2f2', color: '#ef4444', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 4 }}>
              <X size={12} /> Clear filters
            </button>
          )}
        </div>
      </div>

      {/* Task Grid */}
      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: '48px 0' }}>
          <div style={{ width: 36, height: 36, border: '3px solid #e2e8f0', borderTopColor: '#6366f1', borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '64px 0', color: '#94a3b8' }}>
          <div style={{ fontSize: 48, marginBottom: 12 }}>🗂️</div>
          <p style={{ fontSize: 16, fontWeight: 600, color: '#64748b', marginBottom: 6 }}>
            {search || hasActiveFilters ? 'No tasks match your search' : 'No tasks yet'}
          </p>
          <p style={{ fontSize: 13, marginBottom: 20 }}>
            {search || hasActiveFilters ? 'Try adjusting your filters' : 'Create your first task to get started'}
          </p>
          {!search && !hasActiveFilters && (
            <button onClick={openCreate}
              style={{
                padding: '10px 20px', borderRadius: '10px', border: 'none',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 6,
              }}>
              <Plus size={16} /> Create Task
            </button>
          )}
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
          {filteredTasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onEdit={openEdit}
              onDelete={(id) => setDeleteConfirm(id)}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      )}

      {/* Task Modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        onSubmit={editingTask ? handleUpdate : handleCreate}
        task={editingTask}
      />

      {/* Delete Confirm Modal */}
      {deleteConfirm && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(15,23,42,0.5)', backdropFilter: 'blur(4px)', padding: '16px' }}>
          <div className="fade-in" style={{ background: '#fff', borderRadius: '20px', padding: '28px', maxWidth: '380px', width: '100%', textAlign: 'center', boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>🗑️</div>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#1e293b', marginBottom: 8 }}>Delete Task?</h3>
            <p style={{ color: '#64748b', fontSize: 14, marginBottom: 24 }}>This action cannot be undone. The task will be permanently deleted.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button onClick={() => setDeleteConfirm(null)} style={{ flex: 1, padding: '11px', borderRadius: '10px', border: '1.5px solid #e2e8f0', background: '#fff', color: '#64748b', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                Cancel
              </button>
              <button onClick={() => handleDelete(deleteConfirm)} style={{ flex: 1, padding: '11px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: '#fff', fontWeight: 600, fontSize: 14, cursor: 'pointer' }}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TasksPage;
