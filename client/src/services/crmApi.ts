import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { User, Task, TaskStatus } from "../types/crm.types";

export const crmApi = createApi({
  reducerPath: "crmApi", // Уникальное имя этого сервиса в сторе
  // Настраиваем базовый URL. Все запросы будут автоматически начинаться с этого адреса
baseQuery: fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:5001/api',
}),  tagTypes: ["Tasks", "Users"],
  // Описываем эндпоинты
  endpoints: (builder) => ({
    // Запрос на получение списка пользователей
    getUsers: builder.query<User[], void>({
      // возвращает массив User[], а аргументов на вход не принимает (void)
      query: () => "users", // Допишется к baseUrl, получится: .../users
      providesTags: ["Users"],
    }),
    getTasks: builder.query<Task[], void>({
      query: () => "tasks",
      providesTags: ["Tasks"], //этот запрос наполняет кэш тегом Тasks                // Трансформируем ответ сервера под интерфейс приложения
    }),
    addTask: builder.mutation<Task, Task>({
      query: (newTask) => ({
        url: "tasks",
        method: "POST",
        body: newTask,
      }),
      //инвалидируем тэг 'Tasks', getTasks запустится сам
      invalidatesTags: ["Tasks"],
    }),
    updateTaskStatus: builder.mutation<Task, {id:string, status: TaskStatus}>({
query:({id, status})=>({
    url: `tasks/${id}`,
    method:"PATCH",
    body: {status} // RTK Query сам превратит объект в JSON и поставит нужные заголовки
}),
 invalidatesTags: ['Tasks'],
    })
  }),
});

//RTK Query АВТОМАТИЧЕСКИ генерирует кастомные хуки на основе имен эндпоинтов
export const {
  useGetUsersQuery,
  useGetTasksQuery,
  useAddTaskMutation,
  useUpdateTaskStatusMutation,
} = crmApi;
