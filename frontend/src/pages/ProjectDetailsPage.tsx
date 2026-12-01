import { useParams, Link } from "react-router";
import { projects } from "../data/projects";
import "./ProjectDetailsPage.css";

function ProjectDetailsPage() {
  const { projectId } = useParams();

  const numericProjectId = Number(projectId);

  const selectedProject = projects.find(
    (project) => project.id === numericProjectId,
  );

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
    </section>
  );
}

export default ProjectDetailsPage;
