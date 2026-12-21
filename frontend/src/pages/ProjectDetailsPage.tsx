import { useParams, Link } from "react-router";
import { projects } from "../data/projects";
import { tasks } from "../data/tasks";
import TaskCard from "../components/TaskCard";
import "./ProjectDetailsPage.css";
import { useState } from "react";
import type { TaskFilter } from "../types/task";
import TaskFilters from "../components/TaskFilters";
import TaskSearch from "../components/TaskSearch";

function ProjectDetailsPage() {
  const [taskFilter, setTaskFilter] = useState<TaskFilter>("Все");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const { projectId } = useParams();

  const numericProjectId = Number(projectId);

  const selectedProject = projects.find(
    (project) => project.id === numericProjectId,
  );

  const projectTasks = tasks.filter(
    (task) => task.projectId === numericProjectId,
  );

  const filteredTasks = projectTasks.filter((task) => {
    const matchesStatus = taskFilter === "Все" || task.status === taskFilter;
    const matchesSearch = task.title
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase());
    return matchesStatus && matchesSearch;
  });
  const totalTasksCount = projectTasks.length;
  const filteredTasksCount = filteredTasks.length;

  if (!selectedProject) {
    return (
      <section className="project-details">
        <Link to="/projects" className="project-details__back">
          ← Все проекты
        </Link>
        <h1 className="project-details__title">Проект не найден</h1>
        <p className="project-details__description">
          Запрашиваемый проект не существует.
        </p>
      </section>
    );
  }

  return (
    <section className="project-details">
      <Link to="/projects" className="project-details__back">
        ← Все проекты
      </Link>
      <p className="project-details__eyebrow">Обзор проекта</p>
      <h1 className="project-details__title">{selectedProject.name}</h1>
      <p className="project-details__description">Информация о проекте</p>

      <div className="project-details__grid">
        <div className="project-details__card">
          <p className="project-details__label">Идентификатор</p>
          <strong className="project-details__value">
            #{selectedProject.id}
          </strong>
        </div>

        <div className="project-details__card">
          <p className="project-details__label">Статус</p>
          <strong className="project-details__value">
            {selectedProject.status}
          </strong>
        </div>

        <div className="project-details__card project-details__card--wide">
          <p className="project-details__label">Прогресс проекта</p>
          <strong className="project-details__value">
            {selectedProject.progress}%
          </strong>
          <div
            className="project-details__progress-track"
            role="progressbar"
            aria-label="Прогресс проекта"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={selectedProject.progress}
          >
            <div
              className="project-details__progress-fill"
              style={{ width: `${selectedProject.progress}%` }}
            />
          </div>
        </div>
      </div>
      <div className="project-details__tasks">
        <h2 className="project-details__tasks-title">Задачи проекта</h2>
        <TaskFilters value={taskFilter} onChange={setTaskFilter} />
        <TaskSearch value={searchQuery} onChange={setSearchQuery} />
        <p className="project-details__tasks-count">
          Найдено задач: {filteredTasksCount} из {totalTasksCount}
        </p>
        <div className="project-details__tasks-list">
          {filteredTasks.length === 0 ? (
            <p className="project-details__tasks-empty" aria-live="polite">
              {projectTasks.length === 0
                ? "У проекта пока нет задач"
                : "Нет задач по заданным условиям"}
            </p>
          ) : (
            filteredTasks.map((task) => <TaskCard key={task.id} task={task} />)
          )}
        </div>
      </div>
    </section>
  );
}

export default ProjectDetailsPage;
