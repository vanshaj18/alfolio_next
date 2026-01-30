import { siteConfig } from '@/lib/config';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const fullName = `${siteConfig.first_name} ${siteConfig.middle_name} ${siteConfig.last_name}`.trim();

  return (
    <>
      {siteConfig.footer_fixed ? (
        <footer className="fixed-bottom">
          <div className="container mt-0">
            &copy; Copyright {currentYear} {fullName}.{' '}
            <span dangerouslySetInnerHTML={{ __html: siteConfig.footer_text }} />
            {siteConfig.last_updated && (
              <> Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}.</>
            )}
          </div>
        </footer>
      ) : (
        <footer className="sticky-bottom mt-5">
          <div className="container">
            &copy; Copyright {currentYear} {fullName}.{' '}
            <span dangerouslySetInnerHTML={{ __html: siteConfig.footer_text }} />
            {siteConfig.last_updated && (
              <> Last updated: {new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}.</>
            )}
          </div>
        </footer>
      )}
    </>
  );
}
