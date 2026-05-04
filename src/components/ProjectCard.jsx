function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div>
        <span className="project-pill">{project.category}</span>
        <h3>{project.title}</h3>
        <p className="text-muted">{project.description}</p>
      </div>
      <div className="tag-row">
        {project.tags.map((tag) => (
          <span key={tag} className="tag">
            {tag}
          </span>
        ))}
      </div>
      <a className="project-link" href={project.url}>
        View case study
      </a>
    </article>
  );
}

export default ProjectCard;
