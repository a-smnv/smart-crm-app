import type { TaskStatus } from '../constants/TaskStatuses'
export type UserRole = 'developer' | 'pm' | 'qa' | 'designer';

export type UserStatus = 'active' | 'vacation' | 'fired'

export interface User{
    id:number;
    name:string;
    role: UserRole;
    department:string;
    status:UserStatus;
}
export type { TaskStatus };

export interface Task {
  id: string;  
  title:string;            // ID задачи (сделаем строковым, так как часто используются UUID)  title: string;           
  description: string;     // Детальное описание
  assignedTo: number | null; // ID сотрудника, на которого назначена задача. 
                           // Если задача ни на кого не назначена, тут будет null.
  points: number;          // Сложность задачи в Story Points (число)
  status: TaskStatus;      // Статус задачи
  labels: string[];        // Массив текстовых тегов, например ['frontend', 'bug']
  createdAt: string;       // Дата создания в виде строки
}

export interface DenormalizedTask extends Task{
  assignedName?:string;
}
export interface TaskCardProps{
  task:DenormalizedTask
}

export interface ServerTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

