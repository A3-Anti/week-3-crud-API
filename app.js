const express = require('express');
const app = express();
require('dotenv').config();
app.use(express.json());

let todos = [
    { id: 1, task: 'learn Node.js', completed: false},
    { id: 2, task: 'BUILD CRUD API', completed: false},
];

//Get All - Read
app.get('/todos', (req,res) => {
    res.status(200).json(todos);
});

//Post NEW - Create
app.post('/todos', (req,res) => {
    const newTodo = {id: todos.leght + 1, ...req.body };
    todos.push(newTodo);
    res.status(201).json(newTodo);  //Echo back
});



// PATCH update todo
app.patch('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);
  
  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  
  Object.assign(todo, req.body);
  res.status(202).json(todo);
});

// DELETE remove todo
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter(t => t.id !== id);
  
  if (todos.length === initialLength) {
    return res.status(404).json({ message: 'Todo not found' });
  }
  res.status(203).json({ message: 'Todo deleted successfully' });
});

app.use ((err,req,res,next) => {
  res.status(500).json({error: 'Server error!'});
});
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => console.log(`APP is listening on http://localhost:${PORT}`));