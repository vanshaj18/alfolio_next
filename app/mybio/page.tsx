import { getPageBySlug } from '@/lib/markdown';
import Figure from '@/components/Figure';

export default async function MyBio() {
  const page = await getPageBySlug('mybio');
  
  if (!page) {
    return <div>Page not found</div>;
  }

  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title" dangerouslySetInnerHTML={{ __html: page.title }} />
        {page.description && <p className="post-description" dangerouslySetInnerHTML={{ __html: page.description }} />}
      </header>

      <article>
        <div id="bio_anim" dangerouslySetInnerHTML={{ __html: page.content }} />
      </article>
    </div>
  );
}
