import type { Task } from "../types/task";

export const tasks: Task[] = [
  {
    id: 1,
    projectId: 1,
    title: "Разработка Sidebar",
    status: "Завершена",
  },
  {
    id: 2,
    projectId: 1,
    title: "Создание Dashboard",
    status: "Завершена",
  },
  {
    id: 3,
    projectId: 1,
    title: "Разработка страницы проекта",
    status: "Завершена",
  },
  {
    id: 4,
    projectId: 1,
    title: "Создание списка задач",
    status: "В работе",
  },
  {
    id: 5,
    projectId: 1,
    title: "Подключение API",
    status: "Запланирована",
  },
  {
    id: 6,
    projectId: 2,
    title: "Подготовка тестовых сценариев",
    status: "В работе",
  },
  {
    id: 7,
    projectId: 2,
    title: "Проверка интерфейса",
    status: "Запланирована",
  },
];
