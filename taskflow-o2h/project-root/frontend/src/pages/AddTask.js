import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTask } from '../services/api';

const AddTask = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: '', description: '', status: 'Pending' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Task title is required.';
    if (form.description.length < 20)
      errs.description = `Description must be at least 20 characters (${form.description.length}/20).`;
    return errs;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      await createTask(form);
      setSuccess('✅ Task created successfully!');
      setTimeout(() => navigate('/'), 1200);
    } catch (err) {
      setErrors({ api: err.response?.data?.message || 'Failed to create task' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <h1>Add New Task</h1>
        <p className="page-sub">Fill in the details to create a task</p>
      </div>

      <div className="form-card">
        {success && <div className="alert alert-success">{success}</div>}
        {errors.api && <div className="alert alert-error">{errors.api}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Task Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. Build Login Page"
              className={errors.title ? 'input-error' : ''}
            />
            {errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label>
              Description *{' '}
              <small className={form.description.length < 20 ? 'char-warn' : 'char-ok'}>
                ({form.description.length}/20 min)
              </small>
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe what needs to be done (at least 20 characters)..."
              rows={5}
              className={errors.description ? 'input-error' : ''}
            />
            {errors.description && <span className="error-msg">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
            </select>
          </div>

          <div className="form-actions">
            <button type="button" className="btn-secondary" onClick={() => navigate('/')}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Creating...' : '+ Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
