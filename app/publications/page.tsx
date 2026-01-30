import { getPageBySlug } from '@/lib/markdown';
import fs from 'fs';
import path from 'path';

async function getPublications() {
  const bibPath = path.join(process.cwd(), 'content', 'bibliography', 'papers.bib');
  if (!fs.existsSync(bibPath)) return [];
  
  // Simple BibTeX parser - in production, use a proper library
  const bibContent = fs.readFileSync(bibPath, 'utf8');
  const entries: any[] = [];
  
  // This is a simplified parser - you'd want to use bibtex-parser library
  const entryRegex = /@(\w+)\{([^,]+),([^}]+)\}/g;
  let match;
  
  while ((match = entryRegex.exec(bibContent)) !== null) {
    const [, type, key, content] = match;
    const fields: Record<string, string> = { type, key };
    
    // Parse fields
    const fieldRegex = /(\w+)\s*=\s*\{([^}]+)\}/g;
    let fieldMatch;
    while ((fieldMatch = fieldRegex.exec(content)) !== null) {
      const [, fieldName, fieldValue] = fieldMatch;
      fields[fieldName] = fieldValue;
    }
    
    entries.push(fields);
  }
  
  return entries.sort((a, b) => {
    const yearA = parseInt(a.year || '0');
    const yearB = parseInt(b.year || '0');
    return yearB - yearA;
  });
}

export default async function Publications() {
  const page = await getPageBySlug('publications');
  const publications = await getPublications();
  
  // Group by year
  const years = page?.years || [];
  const publicationsByYear: Record<string, any[]> = {};
  
  publications.forEach((pub) => {
    const year = pub.year || 'Unknown';
    if (!publicationsByYear[year]) {
      publicationsByYear[year] = [];
    }
    publicationsByYear[year].push(pub);
  });

  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">{page?.title || 'Publications'}</h1>
        {page?.description && (
          <p className="post-description" dangerouslySetInnerHTML={{ __html: page.description }} />
        )}
      </header>

      <article>
        <div className="publications">
          {years.map((year) => {
            if (!publicationsByYear[year]?.length) return null;
            return (
              <div key={year}>
                <h2 className="year">{year}</h2>
                <ol className="bibliography">
                  {publicationsByYear[year].map((pub, idx) => (
                    <li key={`${pub.key}-${idx}`}>
                      <div className="row">
                        {pub.abbr && (
                          <div className="col-sm-2 abbr">
                            <abbr className="badge">{pub.abbr}</abbr>
                          </div>
                        )}
                        <div id={pub.key} className={`col-sm-${pub.abbr ? '8' : '10'}`}>
                          <div className="title">{pub.title}</div>
                          <div className="author">{pub.author}</div>
                          {pub.journal && (
                            <div className="periodical">
                              <em>{pub.journal}</em> {pub.year}
                            </div>
                          )}
                          <div className="links">
                            {pub.abstract && (
                              <a className="abstract btn btn-sm z-depth-0" role="button">Abs</a>
                            )}
                            {pub.arxiv && (
                              <a href={`http://arxiv.org/abs/${pub.arxiv}`} className="btn btn-sm z-depth-0" role="button">arXiv</a>
                            )}
                            {pub.pdf && (
                              <a href={pub.pdf.startsWith('http') ? pub.pdf : `/assets/pdf/${pub.pdf}`} className="btn btn-sm z-depth-0" role="button">PDF</a>
                            )}
                            {pub.html && (
                              <a href={pub.html} className="btn btn-sm z-depth-0" role="button">HTML</a>
                            )}
                            {pub.code && (
                              <a href={pub.code} className="btn btn-sm z-depth-0" role="button">Code</a>
                            )}
                          </div>
                          {pub.abstract && (
                            <div className="abstract hidden">
                              <p>{pub.abstract}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </article>
    </div>
  );
}
