import express from 'express';
import db from './db.js';

const app = express();
app.use(express.json());

app.post('/', (request, response) => {
  const task = db.create(request.body);
  response.status(201).send(task);
});

app.get('/', (request, response) => {
  const tasks = db.read();

  response.status(200).send(tasks);
});

app.put('/:id', (request, response) => {
  const task = db.update(request.params.id, request.body);
  if (!task) {
    response.status(404).send('Task not found');
  } else {
    response.status(200).send(task);
  }
});

app.delete('/:id', (request, response) => {
  db.deleteTask(request.params.id);
  response.sendStatus(205);
});

app.listen(80);
