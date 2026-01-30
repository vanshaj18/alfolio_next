import { getPageBySlug } from '@/lib/markdown';
import { siteConfig } from '@/lib/config';
import News from '@/components/News';
import Social from '@/components/Social';
import Figure from '@/components/Figure';

export default async function Home() {
  const page = await getPageBySlug('about');
  
  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">
          {siteConfig.title === "blank" ? (
            <>
              <span className="font-weight-bold">{siteConfig.first_name}</span>{' '}
              {siteConfig.middle_name} {siteConfig.last_name}
            </>
          ) : (
            siteConfig.title
          )}
        </h1>
        {page?.subtitle && <p className="desc" dangerouslySetInnerHTML={{ __html: page.subtitle }} />}
      </header>

      <article>
        {page?.profile && (
          <div className={`profile float-${page.profile.align === 'left' ? 'left' : 'right'}`}>
            {page.profile.image && (
              <Figure
                path={page.profile.image}
                class="img-fluid z-depth-1 profile-circular"
                alt="vanshaj_kerni"
              />
            )}
            {page.profile.address && (
              <div className="address" dangerouslySetInnerHTML={{ __html: page.profile.address }} />
            )}
          </div>
        )}

        <div className="clearfix">
          {page?.content && (
            <div dangerouslySetInnerHTML={{ __html: page.content }} />
          )}
        </div>

        {page?.news && <News />}
        
        {page?.social && (
          <div className="social">
            <div className="contact-icons">
              <Social />
            </div>
            <div className="contact-note">
              {/* Add contact note if needed */}
            </div>
          </div>
        )}
      </article>
    </div>
  );
}
