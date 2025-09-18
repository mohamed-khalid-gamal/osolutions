const mongoose = require('mongoose');

const VALID_PRIORITIES = ['low', 'medium', 'high'];

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  priority: { type: String, enum: VALID_PRIORITIES, default: 'medium' },
  completed: { type: Boolean, default: false },
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true },
});

taskSchema.virtual('image_url').get(function () {
  const seed = this._id ? this._id.toString() : Math.random().toString(36).substring(2, 9);
  return `https://picsum.photos/seed/task${seed}/400/300`;
});

taskSchema.statics.VALID_PRIORITIES = VALID_PRIORITIES;

module.exports = mongoose.model('Task', taskSchema);
