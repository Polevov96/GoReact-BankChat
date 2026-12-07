import type { Task, TaskStatus } from "../types/task";
const statusClasses: Record<TaskStatus, string> = {
  Запланирована: "planned",
  "В работе": "in-progress",
  Завершена: "completed",
};
type TaskCardProps = {
  task: Task;
};

function TaskCard({ task }: TaskCardProps) {
  const statusClass = statusClasses[task.status];
  return (
    <div className="task-card">
      <h3 className="task-card__title">{task.title}</h3>

      <span className={`task-card__status task-card__status--${statusClass}`}>
        {task.status}
      </span>
    </div>
  );
}

export default TaskCard;
