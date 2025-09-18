const express = require('express');
const mongoose = require('mongoose');
const tasksRouter = require('./routes/task');
const categoriesRouter = require('./routes/categories');
const helmet = require('helmet');

let app = express();

app.use(express.json());

app.use(helmet());


app.get('/', (req, res) => res.json({ ok: true, msg: 'Task API running' }));

app.use('/categories', categoriesRouter);
app.use('/tasks', tasksRouter);

let MONGO_URI = 'mongodb://localhost:27017/task_api';
let PORT = 3000;

mongoose.set('strictQuery', true);

mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || 'Internal Server Error' });
});

process.on('SIGINT', () => {
  console.log('Shutting down gracefully');
  mongoose.disconnect().then(() => process.exit(0));
});
