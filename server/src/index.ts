import express, { type Request, type Response} from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';
import 'dotenv/config';

const app = express()
const prisma = new PrismaClient();

const PORT =process.env.PORT || 5001;

//Middlewares
app.use(cors({
  origin:['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
}));
app.use(express.json()) //для парсинга JSON

// 1. Получить всех пользователей
app.get('/api/users', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// 2. Получить все задачи (сортируем от новых к старым)
app.get('/api/tasks', async (req, res) => {
  const tasks = await prisma.task.findMany({
    orderBy: { createdAt: 'desc' },
  });
  res.json(tasks);
});

// 3. Создать новую задачу
app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description, assignedTo, points, status, labels } = req.body;
    const newTask = await prisma.task.create({
      data: {
        title,
        description,
        assignedTo: assignedTo ?? null,
        points: Number(points) || 1,
        status: status || 'todo',
        labels: labels || [],
      },
    });
    res.status(201).json(newTask);
  } catch (error) {
    res.status(400).json({ message: 'Ошибка при создании задачи', error });
  }
});

// 4. Обновить статус (или другие поля) задачи
app.patch('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedTask = await prisma.task.update({
      where: { id },
      data: req.body,
    });
    res.json(updatedTask);
  } catch (error) {
    res.status(404).json({ message: 'Задача не найдена', error });
  }
});

// 5. Удалить задачу
app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.task.delete({ where: { id } });
    res.status(204).send();
  } catch (error) {
    res.status(404).json({ message: 'Задача не найдена', error });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});