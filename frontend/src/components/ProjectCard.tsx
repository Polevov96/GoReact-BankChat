import { Link } from "react-router";

type ProjectCardProps = {
  id: number;
  name: string;
  status: string;
  progress: number;
};

function ProjectCard({ id, name, status, progress }: ProjectCardProps) {
  const projectPath = `/projects/${id}`;
  return (
    <Link to={projectPath} className="project-card">
      <p className="project-card__name">{name}</p>
      <strong className="project-card__status">{status}</strong>
      <strong className="project-card__progress">{progress}%</strong>
    </Link>
  );
}

export default ProjectCard;
