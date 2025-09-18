const express = require('express');
const router = express.Router();
const Category = require('../Models/Category');

router.get('/', async (req, res, next) => {
  try {
    let categories = await Category.find().sort({ name: 1 }).lean();
    res.json(categories);
  } catch (err) {
    next(err);
  }
});

router.post('/',  async (req, res, next) => {
  try {
    let name = req.body.name;
    let color = req.body.color;
    if (!name) return res.status(400).json({ error: 'name is required' });

    let c = new Category({ name: name, color: color });
    await c.save();
    return res.status(201).json(c);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
