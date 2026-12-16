export type TaskStatus = "Запланирована" | "В работе" | "Завершена";

export type TaskFilter = TaskStatus | "Все";

export type Task = {
  id: number;
  projectId: number;
  title: string;
  status: TaskStatus;
};

export type TaskFilterOption = {
  value: TaskFilter;
  label: string;
};
