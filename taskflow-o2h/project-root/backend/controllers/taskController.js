const Task = require('../models/Task');

// @desc  Get all tasks (with search, filter, pagination, sort)
// @route GET /api/tasks
const getTasks = async (req, res) => {
  try {
    const { status, search, page = 1, limit = 10, sort = '-createdAt' } = req.query;

    const query = {};
    if (status && status !== 'All') query.status = status;
    if (search) query.title = { $regex: search, $options: 'i' };

    const total = await Task.countDocuments(query);
    const tasks = await Task.find(query)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    // Stats
    const stats = {
      total: await Task.countDocuments(),
      pending: await Task.countDocuments({ status: 'Pending' }),
      inProgress: await Task.countDocuments({ status: 'In Progress' }),
      completed: await Task.countDocuments({ status: 'Completed' }),
    };

    res.json({
      success: true,
      tasks,
      stats,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / limit),
        limit: Number(limit),
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Create task
// @route POST /api/tasks
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ success: false, message: 'Task title is required' });
    }
    if (!description || description.length < 20) {
      return res.status(400).json({ success: false, message: 'Description must be at least 20 characters' });
    }

    const task = await Task.create({ title, description, status: status || 'Pending' });
    res.status(201).json({ success: true, task });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Update task status
// @route PUT /api/tasks/:id
const updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });

    const { status, title, description } = req.body;
    if (status) task.status = status;
    if (title) task.title = title;
    if (description) task.description = description;

    const updated = await task.save();
    res.json({ success: true, task: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc  Delete task
// @route DELETE /api/tasks/:id
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ success: false, message: 'Task not found' });
    res.json({ success: true, message: 'Task deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
