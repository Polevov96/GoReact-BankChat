export type TaskStatus = "Запланирована" | "В работе" | "Завершена";

export type Task = {
  id: number;
  projectId: number;
  title: string;
  status: TaskStatus;
};
