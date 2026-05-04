import ProjectCard from './ProjectCard.jsx';

function Projects({ projects, categories, activeCategory, onCategoryChange }) {
  return (
    <section id="projects" className="projects container-card">
      <div className="section-title">Projects</div>
      <div className="project-controls">
        <p>Filter by category</p>
        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? 'filter-button active' : 'filter-button'}
              onClick={() => onCategoryChange(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
