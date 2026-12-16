type TaskSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

function TaskSearch({ value, onChange }: TaskSearchProps) {
  return (
    <div>
      <input
        className="task-search"
        aria-label="Поиск задач по названию"
        type="text"
        onChange={(event) => onChange(event.target.value)}
        value={value}
        placeholder="Поиск задач по названию..."
      />
    </div>
  );
}

export default TaskSearch;
