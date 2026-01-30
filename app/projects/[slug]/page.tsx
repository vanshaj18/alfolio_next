import { getAllProjects, getProjectBySlug } from '@/lib/markdown';
import { notFound } from 'next/navigation';
import Figure from '@/components/Figure';

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProjectBySlug(params.slug);
  
  if (!project) {
    notFound();
  }

  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">{project.title}</h1>
        {project.description && (
          <p className="post-description" dangerouslySetInnerHTML={{ __html: project.description }} />
        )}
      </header>

      <article>
        {project.content && (
          <div dangerouslySetInnerHTML={{ __html: project.content }} />
        )}
      </article>
    </div>
  );
}
