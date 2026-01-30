import { getAllProjects } from '@/lib/markdown';
import { getPageBySlug } from '@/lib/markdown';
import Link from 'next/link';
import Figure from '@/components/Figure';

function ProjectCard({ project }: { project: any }) {
  const projectUrl = project.redirect || `/projects/${project.slug}`;
  
  return (
    <div className="grid-item">
      <Link href={projectUrl}>
        <div className="card hoverable">
          {project.img && (
            <Figure
              path={project.img}
              alt="project thumbnail"
            />
          )}
          <div className="card-body">
            <h2 className="card-title">{project.title}</h2>
            <p className="card-text" dangerouslySetInnerHTML={{ __html: project.description }} />
            <div className="row ml-1 mr-1 p-0">
              {project.github && (
                <div className="github-icon">
                  <div className="icon" data-toggle="tooltip" title="Code Repository">
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-github gh-icon"></i>
                    </a>
                  </div>
                  {project.github_stars && (
                    <span className="stars" data-toggle="tooltip" title="GitHub Stars">
                      <i className="fas fa-star"></i>
                      <span id={`${project.github_stars}-stars`}></span>
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default async function Projects() {
  const page = await getPageBySlug('projects');
  const projects = await getAllProjects();
  
  // Group by category if enabled
  const categories = page?.display_categories || [];
  const categorizedProjects: Record<string, any[]> = {};
  const uncategorizedProjects: any[] = [];

  projects.forEach((project) => {
    if (project.category && categories.includes(project.category)) {
      if (!categorizedProjects[project.category]) {
        categorizedProjects[project.category] = [];
      }
      categorizedProjects[project.category].push(project);
    } else {
      uncategorizedProjects.push(project);
    }
  });

  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">{page?.title || 'Research'}</h1>
        {page?.description && (
          <p className="post-description" dangerouslySetInnerHTML={{ __html: page.description }} />
        )}
      </header>

      <article>
        <div id="projects">
          {categories.length > 0 && Object.keys(categorizedProjects).length > 0 ? (
            <>
              {categories.map((category) => {
                if (!categorizedProjects[category]?.length) return null;
                return (
                  <div key={category}>
                    <h2 className="category">{category}</h2>
                    <div className="grid">
                      {categorizedProjects[category].map((project) => (
                        <ProjectCard key={project.slug} project={project} />
                      ))}
                    </div>
                  </div>
                );
              })}
              {uncategorizedProjects.length > 0 && (
                <div className="grid">
                  {uncategorizedProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="grid">
              {projects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
