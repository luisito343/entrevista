import express, { type Application } from 'express'
import { TaskController } from './controller/TaskController.js';
import { body } from 'express-validator';

const app: Application = express();

app.use(express.json());

app.get("/tasks",TaskController.getAllTask);

app.post("/create-task", TaskController.createNewTask);

app.delete("/tasks/:id", TaskController.deleteTask);

export default app;