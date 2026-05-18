require('dotenv').config(); // Load .env variables

const express = require('express');
const connectDb = require('./config/db');
const todoModel = require('./models/todo.models')
const app = express();

app.use(express.json()); // Parse JSON bodies

connectDb(); //connect to MongoDB.

// GET All – Read
app.get('/todos', async (req, res) => {
  const query = req.query;
  let filter = {};

  if (query.completed) {
    filter.completed = query.completed;
  }
  const todos = await todoModel.find(filter); //mongoose find()
  res.json(todos); // Send array as of items
});

//GET One – Read
app.get('/todos/:id', async (req, res) => {
  try {
    const id = req.params.id;
  const todo = await todoModel.findById(id); // Mongoose findById
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  res.status(200).json(todo); // Send single object
  } catch (error) {
    res.status(500).json({error: error.message});
  }
});

// POST New – Create
app.post('/todos', async (req, res) => {
  const {task} = req.body;
  if (!task.trim()) return res.status(400).json({error: 'Task is required'});
  const newTodo = todoModel({task, completed: req.body.completed}); //create mongoose document

  await newTodo.save();

  res.status(201).json(newTodo);
});

// PATCH Update – Partial
app.patch('/todos/:id', async (req, res) => {
  const id = req.params.id;
  const todo = await todoModel.findByIdAndUpdate(id, req.body, {new: true}); //Mongoose findByIdAndUpdate
  if(!todo)return res.status(404).json({message: 'Todo not found'});
  res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id',async (req, res) => {
  const id = req.params.id;
  const todo = await todoModel.findByIdAndDelete(id);
  if (!todo) return res.status(404).json({message: 'Todo not found'});
  res.status(204).send(); //Silent success
});

app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  console.error(err.stack)
  res.status(500).json({ error: 'Server error!' });
});

const PORT = process.env.PORT;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
