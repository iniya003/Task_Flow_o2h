import React from 'react';

const StatsBar = ({ stats }) => {
  if (!stats) return null;
  const cards = [
    { label: 'Total Tasks', value: stats.total, icon: '📋', color: '#6366f1' },
    { label: 'Pending', value: stats.pending, icon: '⏳', color: '#f59e0b' },
    { label: 'In Progress', value: stats.inProgress, icon: '🔄', color: '#3b82f6' },
    { label: 'Completed', value: stats.completed, icon: '✅', color: '#10b981' },
  ];

  return (
    <div className="stats-bar">
      {cards.map((c) => (
        <div className="stat-card" key={c.label} style={{ borderTop: `3px solid ${c.color}` }}>
          <span className="stat-icon">{c.icon}</span>
          <div>
            <p className="stat-value" style={{ color: c.color }}>{c.value}</p>
            <p className="stat-label">{c.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
