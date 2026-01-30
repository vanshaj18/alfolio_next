import { getAllPosts, getPostBySlug } from '@/lib/markdown';
import { notFound } from 'next/navigation';
import { formatDate, getYear } from '@/lib/utils';
import Link from 'next/link';

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  
  if (!post) {
    notFound();
  }

  const year = post.date ? getYear(post.date) : '';
  const tags: string[] = post.tags || [];
  const categories: string[] = post.categories || [];

  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">{post.title}</h1>
        <p className="post-meta">
          {post.date && formatDate(post.date)}
          {post.author && ` • ${post.author}`}
          {post.meta && ` • ${post.meta}`}
        </p>
        <p className="post-tags">
          {year && (
            <Link href={`/blog/${year}`}>
              <i className="fas fa-calendar fa-sm"></i> {year}
            </Link>
          )}
          {tags.length > 0 && (
            <>
              {' '}&middot;{' '}
              {tags.map((tag, idx) => (
                <span key={tag}>
                  <Link href={`/blog/tag/${tag}`}>
                    <i className="fas fa-hashtag fa-sm"></i> {tag}
                  </Link>
                  {idx < tags.length - 1 && ' '}
                </span>
              ))}
            </>
          )}
          {categories.length > 0 && (
            <>
              {' '}&middot;{' '}
              {categories.map((category, idx) => (
                <span key={category}>
                  <Link href={`/blog/category/${category}`}>
                    <i className="fas fa-tag fa-sm"></i> {category}
                  </Link>
                  {idx < categories.length - 1 && ' '}
                </span>
              ))}
            </>
          )}
        </p>
      </header>

      <article className="post-content">
        <div dangerouslySetInnerHTML={{ __html: post.content }} />
      </article>
    </div>
  );
}
