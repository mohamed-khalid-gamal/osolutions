let express = require('express');
let router = express.Router();
const mongoose = require('mongoose');
const Task = require('../Models/Task');
const Category = require('../Models/Category');

let VALID_PRIORITIES = Task.VALID_PRIORITIES || ['low', 'medium', 'high'];

router.get('/', async (req, res, next) => {
  try {
    let tasks = await Task.find()
      .sort({ createdAt: -1 })
      .populate('category')   
      .lean({ virtuals: true });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    let id = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(id)) return res.status(400).json({ error: 'invalid id' });

    let task = await Task.findById(id).populate('category').lean({ virtuals: true });
    if (!task) return res.status(404).json({ error: 'task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  try {
    let title = req.body.title;
    let description = req.body.description;
    let categoryId = req.body.category;
    let priority = req.body.priority;
    if (!title) return res.status(400).json({ error: 'title is required' });
    if (!categoryId) return res.status(400).json({ error: 'category is required' });
    if (priority && !VALID_PRIORITIES.includes(priority)) {
      return res.status(400).json({ error: `priority must be one of: ${VALID_PRIORITIES.join(', ')}` });
    }
    let cat = await Category.findById(categoryId);
    if (!cat) return res.status(400).json({ error: 'category not found' });

    const t = new Task({
      title: title,
      description: description || '',
      category: categoryId,
      priority: priority || undefined,
    });

    await t.save();
    let created = await Task.findById(t._id).populate('category').lean({ virtuals: true });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/toggle', async (req, res, next) => {
  try {
    let id = req.params.id;

    let task = await Task.findById(id);
    if (!task) return res.status(404).json({ error: 'task not found' });

    task.completed = !task.completed;
    await task.save();

    let updated = await Task.findById(id).populate('category').lean({ virtuals: true });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
