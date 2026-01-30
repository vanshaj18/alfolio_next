import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkHtml from 'remark-html';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize from 'rehype-sanitize';
import rehypeStringify from 'rehype-stringify';

const postsDirectory = path.join(process.cwd(), 'content', 'posts');
const newsDirectory = path.join(process.cwd(), 'content', 'news');
const projectsDirectory = path.join(process.cwd(), 'content', 'projects');
const pagesDirectory = path.join(process.cwd(), 'content', 'pages');
const coursesDirectory = path.join(process.cwd(), 'content', 'courses');

export async function getPostSlugs(): Promise<string[]> {
  if (!fs.existsSync(postsDirectory)) return [];
  return fs.readdirSync(postsDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => {
      // Extract slug from filename (e.g., "2015-03-15-title.md" -> "2015-03-15-title")
      return name.replace(/\.md$/, '');
    });
}

export async function getPostBySlug(slug: string): Promise<any> {
  const fullPath = path.join(postsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { allowDangerousHtml: true })
    .process(content);
  
  return {
    slug,
    ...data,
    content: processedContent.toString(),
    date: data.date ? new Date(data.date).toISOString() : null,
  };
}

export async function getAllPosts(): Promise<any[]> {
  const slugs = await getPostSlugs();
  const posts = await Promise.all(slugs.map(slug => getPostBySlug(slug)));
  return posts
    .filter(Boolean)
    .sort((a, b) => {
      if (!a.date || !b.date) return 0;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
}

export async function getNewsSlugs(): Promise<string[]> {
  if (!fs.existsSync(newsDirectory)) return [];
  return fs.readdirSync(newsDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => name.replace(/\.md$/, ''));
}

export async function getNewsBySlug(slug: string): Promise<any> {
  const fullPath = path.join(newsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { allowDangerousHtml: true })
    .process(content);
  
  return {
    slug,
    ...data,
    content: processedContent.toString(),
    date: data.date ? new Date(data.date).toISOString() : null,
  };
}

export async function getAllNews(): Promise<any[]> {
  const slugs = await getNewsSlugs();
  const news = await Promise.all(slugs.map(slug => getNewsBySlug(slug)));
  return news
    .filter(Boolean)
    .sort((a, b) => {
      if (!a.date || !b.date) return 0;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
}

export async function getProjectSlugs(): Promise<string[]> {
  if (!fs.existsSync(projectsDirectory)) return [];
  return fs.readdirSync(projectsDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => {
      // Handle numbered project files (e.g., "1_project.md" -> "1_project")
      return name.replace(/\.md$/, '');
    });
}

export async function getProjectBySlug(slug: string): Promise<any> {
  const fullPath = path.join(projectsDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { allowDangerousHtml: true })
    .process(content);
  
  return {
    slug,
    ...data,
    content: processedContent.toString(),
  };
}

export async function getAllProjects(): Promise<any[]> {
  const slugs = await getProjectSlugs();
  const projects = await Promise.all(slugs.map(slug => getProjectBySlug(slug)));
  return projects
    .filter(Boolean)
    .sort((a, b) => {
      const importanceA = a.importance || 0;
      const importanceB = b.importance || 0;
      return importanceA - importanceB;
    });
}

export async function getPageBySlug(slug: string): Promise<any> {
  const fullPath = path.join(pagesDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { allowDangerousHtml: true })
    .process(content);
  
  return {
    slug,
    ...data,
    content: processedContent.toString(),
  };
}

export async function getCourseSlugs(): Promise<string[]> {
  if (!fs.existsSync(coursesDirectory)) return [];
  return fs.readdirSync(coursesDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => name.replace(/\.md$/, ''));
}

export async function getCourseBySlug(slug: string): Promise<any> {
  const fullPath = path.join(coursesDirectory, `${slug}.md`);
  if (!fs.existsSync(fullPath)) return null;
  
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);
  
  const processedContent = await remark()
    .use(remarkGfm)
    .use(remarkHtml, { allowDangerousHtml: true })
    .process(content);
  
  return {
    slug,
    ...data,
    content: processedContent.toString(),
  };
}

export async function getAllCourses(): Promise<any[]> {
  const slugs = await getCourseSlugs();
  const courses = await Promise.all(slugs.map(slug => getCourseBySlug(slug)));
  return courses
    .filter(Boolean)
    .sort((a, b) => {
      // Sort by term if available, otherwise by title
      if (a.term && b.term) {
        return b.term.localeCompare(a.term);
      }
      return (a.title || '').localeCompare(b.title || '');
    });
}
