import { getAllNews } from '@/lib/markdown';
import { siteConfig } from '@/lib/config';
import { formatDateShort } from '@/lib/utils';
import Link from 'next/link';

export default async function News() {
  const allNews = await getAllNews();
  const news = allNews.slice(0, siteConfig.news_limit);

  if (news.length === 0) {
    return (
      <div className="news">
        <h2>news</h2>
        <p>No news so far...</p>
      </div>
    );
  }

  return (
    <div className="news">
      <h2>news</h2>
      <div className="table-responsive">
        <table className="table table-sm table-borderless">
          <tbody>
            {news.map((item: any) => (
              <tr key={item.slug}>
                <th scope="row">{formatDateShort(item.date)}</th>
                <td>
                  {item.inline ? (
                    <div dangerouslySetInnerHTML={{ __html: item.content }} />
                  ) : (
                    <Link href={`/news/${item.slug}`} className="news-title">
                      {item.title}
                    </Link>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
