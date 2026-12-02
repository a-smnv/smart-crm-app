import express, { type Request, type Response} from 'express';
import cors from 'cors';

const app = express()
const PORT =5001;

//Middlewares
app.use(cors({
  origin:['http://localhost:5173', 'http://localhost:5174', 'http://localhost:3000'],
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'OPTIONS'],
}));
app.use(express.json()) //для парсинга JSON

const users = [
  { id: 1, name: 'Иван Иванов', role: 'developer', department: 'IT', status: 'active' },
  { id: 2, name: 'Анна Сидорова', role: 'pm', department: 'Management', status: 'active' },
  { id: 3, name: 'Петр Петров', role: 'developer', department: 'IT', status: 'vacation' },
  { id: 4, name: 'Елена Кузнецова', role: 'qa', department: 'QA', status: 'active' },
];

let tasks = [
  { id: '101', title: 'Настроить Express сервер', description: 'Сделать REST API для CRM', assignedTo: 1, points: 5, status: 'in_progress', labels: ['backend', 'high-priority'], createdAt: '2026-11-25' },
  { id: '102', title: 'Упаковать проект в Docker', description: 'Написать Dockerfile и docker-compose', assignedTo: 3, points: 8, status: 'todo', labels: ['devops'], createdAt: '2026-11-25' },
];

app.get('/api/users',(req:Request, res:Response)=>{
    res.json(users);
});

app.get('/api/tasks',(req:Request, res:Response)=>{
res.json(tasks);
})
//принимает новую задачу с фронта и сохраняет ее
app.post('/api/tasks',(req:Request, res:Response)=>{
const newTask = req.body;
tasks.push(newTask);
res.status(201).json(newTask);// 201 успешно создано
})

// для обновления статуса задачи
app.patch('/api/tasks/:id',(req: Request, res:Response)=>{
    const taskId= req.params.id;
    const taskStatus= req.body.status;
    const targetTask = tasks.find(task=>task.id === taskId)
  if(!targetTask) {
    return res.status(404).json({message:'Task not found'});
  }
   targetTask.status=taskStatus 
   return res.json(targetTask)
})

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`)
});

