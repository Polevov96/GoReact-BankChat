import type { TaskFilterOption } from "../types/task";

export const taskFilters: TaskFilterOption[] = [
  {
    value: "Все",
    label: "Все",
  },
  {
    value: "Запланирована",
    label: "Запланирована",
  },
  {
    value: "В работе",
    label: "В работе",
  },
  {
    value: "Завершена",
    label: "Завершённые",
  },
];
