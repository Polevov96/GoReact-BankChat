import type { TaskFilter } from "../types/task";
import { taskFilters } from "../data/taskFilters";

type TaskFiltersProps = {
  value: TaskFilter;
  onChange: (value: TaskFilter) => void;
};
function TaskFilters({ value, onChange }: TaskFiltersProps) {
  return (
    <div className="project-filters">
      {taskFilters.map((filterStatus) => (
        <button
          className={
            value === filterStatus.value
              ? "filter-button filter-button--active"
              : "filter-button"
          }
          type="button"
          aria-pressed={value === filterStatus.value}
          key={filterStatus.value}
          onClick={() => onChange(filterStatus.value)}
        >
          {filterStatus.label}
        </button>
      ))}
    </div>
  );
}
export default TaskFilters;
