import React, { useState, useEffect, useCallback } from 'react';
import { fetchTasks, updateTask, deleteTask } from '../services/api';
import TaskCard from '../components/TaskCard';
import StatsBar from '../components/StatsBar';
import Loader from '../components/Loader';

const STATUSES = ['All', 'Pending', 'In Progress', 'Completed'];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState(null);
  const [sort, setSort] = useState('-createdAt');
  const [error, setError] = useState('');

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 6, sort };
      if (filter !== 'All') params.status = filter;
      if (search.trim()) params.search = search.trim();

      const { data } = await fetchTasks(params);
      setTasks(data.tasks);
      setStats(data.stats);
      setPagination(data.pagination);
    } catch (err) {
      setError('Failed to load tasks. Make sure the backend is running.');
    } finally {
      setLoading(false);
    }
  }, [filter, search, page, sort]);

  useEffect(() => {
    const debounce = setTimeout(loadTasks, 300);
    return () => clearTimeout(debounce);
  }, [loadTasks]);

  const handleComplete = async (id) => {
    try {
      await updateTask(id, { status: 'Completed' });
      loadTasks();
    } catch {
      alert('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTask(id);
      loadTasks();
    } catch {
      alert('Failed to delete task');
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Task Dashboard</h1>
        <p className="page-sub">Manage and track all your tasks</p>
      </div>

      <StatsBar stats={stats} />

      {/* Toolbar */}
      <div className="toolbar">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search tasks..."
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
        />
        <div className="filter-group">
          {STATUSES.map((s) => (
            <button
              key={s}
              className={`filter-btn ${filter === s ? 'active' : ''}`}
              onClick={() => { setFilter(s); setPage(1); }}
            >
              {s}
            </button>
          ))}
        </div>
        <select
          className="sort-select"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="-createdAt">Newest First</option>
          <option value="createdAt">Oldest First</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {loading ? (
        <Loader text="Fetching tasks..." />
      ) : tasks.length === 0 ? (
        <div className="empty-state">
          <p className="empty-icon">📭</p>
          <h3>No tasks found</h3>
          <p>Try a different filter or create a new task.</p>
        </div>
      ) : (
        <div className="task-grid">
          {tasks.map((task) => (
            <TaskCard
              key={task._id}
              task={task}
              onComplete={handleComplete}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="pagination">
          <button
            className="page-btn"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
          >
            ← Prev
          </button>
          {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              className={`page-btn ${page === p ? 'active' : ''}`}
              onClick={() => setPage(p)}
            >
              {p}
            </button>
          ))}
          <button
            className="page-btn"
            disabled={page === pagination.pages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
