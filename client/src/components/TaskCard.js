import React from 'react';
import { Pencil, Trash2, Calendar, Flag } from 'lucide-react';
import { priorityColors, statusColors, categoryIcons, formatDate, isOverdue } from '../utils/helpers';

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => {
  const pc = priorityColors[task.priority] || priorityColors.medium;
  const sc = statusColors[task.status] || statusColors.todo;
  const overdue = isOverdue(task.dueDate, task.status);

  return (
    <div
      className="fade-in"
      style={{
        background: '#fff',
        borderRadius: '14px',
        padding: '16px',
        border: '1.5px solid #f1f5f9',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        transition: 'box-shadow 0.2s ease, transform 0.2s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 12px rgba(99,102,241,0.12)';
        e.currentTarget.style.transform = 'translateY(-1px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.05)';
        e.currentTarget.style.transform = 'translateY(0)';
      }}
    >
      {/* Top row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: '20px',
            background: sc.bg, color: sc.text, textTransform: 'capitalize',
          }}>
            {task.status.replace('-', ' ')}
          </span>
          <span style={{
            fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: '20px',
            background: pc.bg, color: pc.text,
          }}>
            <Flag size={10} style={{ display: 'inline', marginRight: 3 }} />
            {task.priority}
          </span>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            onClick={() => onEdit(task)}
            title="Edit"
            style={{
              background: '#f8fafc', border: 'none', borderRadius: '8px',
              padding: '6px', cursor: 'pointer', color: '#6366f1', transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#e0e7ff'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
          >
            <Pencil size={14} />
          </button>
          <button
            onClick={() => onDelete(task._id)}
            title="Delete"
            style={{
              background: '#f8fafc', border: 'none', borderRadius: '8px',
              padding: '6px', cursor: 'pointer', color: '#ef4444', transition: 'background 0.15s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#fef2f2'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#f8fafc'}
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>

      {/* Title */}
      <h3
        className="line-clamp-2"
        style={{
          fontWeight: 600, fontSize: '15px', color: '#1e293b',
          marginBottom: '6px', lineHeight: 1.4,
          textDecoration: task.status === 'completed' ? 'line-through' : 'none',
          opacity: task.status === 'completed' ? 0.6 : 1,
        }}
      >
        {task.title}
      </h3>

      {/* Description */}
      {task.description && (
        <p
          className="line-clamp-2"
          style={{ fontSize: '13px', color: '#64748b', marginBottom: '12px', lineHeight: 1.5 }}
        >
          {task.description}
        </p>
      )}

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}>
          <span style={{ fontSize: '14px' }}>{categoryIcons[task.category]}</span>
          <span style={{ color: '#94a3b8', textTransform: 'capitalize' }}>{task.category}</span>
        </div>

        {task.dueDate && (
          <div style={{
            display: 'flex', alignItems: 'center', gap: '4px',
            fontSize: '12px', fontWeight: 500,
            color: overdue ? '#ef4444' : '#64748b',
            background: overdue ? '#fef2f2' : '#f8fafc',
            padding: '3px 8px', borderRadius: '20px',
          }}>
            <Calendar size={11} />
            {formatDate(task.dueDate)}
            {overdue && ' · Overdue'}
          </div>
        )}
      </div>

      {/* Quick status toggle */}
      {task.status !== 'completed' && (
        <button
          onClick={() => onStatusChange(task._id, task.status === 'todo' ? 'in-progress' : 'completed')}
          style={{
            marginTop: '12px', width: '100%', padding: '7px',
            borderRadius: '8px', border: '1.5px solid #e2e8f0',
            background: '#f8fafc', fontSize: '12px', fontWeight: 600,
            color: '#475569', cursor: 'pointer', transition: 'all 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#e0e7ff';
            e.currentTarget.style.color = '#6366f1';
            e.currentTarget.style.borderColor = '#6366f1';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#f8fafc';
            e.currentTarget.style.color = '#475569';
            e.currentTarget.style.borderColor = '#e2e8f0';
          }}
        >
          {task.status === 'todo' ? '▶ Start Task' : '✓ Mark Complete'}
        </button>
      )}
    </div>
  );
};

export default TaskCard;
