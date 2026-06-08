const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const todoRoutes = require('./routes/todo');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

app.get('/', (req, res) => res.send('API running'));

app.get('/jobs', (req, res) => {
  // Logic for fetching jobs
  res.json([{ Company: "Google", Role: "SDE" }]);
  res.send('Jobs endpoint');
});

app.listen(5001, () => console.log('Server on port 5001'));