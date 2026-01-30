'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig, getSiteTitle } from '@/lib/config';
import Social from './Social';

export default function Header() {
  const pathname = usePathname();
  const siteTitle = getSiteTitle();

  const isHome = pathname === '/';
  const isBlog = pathname?.includes('/blog');

  return (
    <header>
      <nav 
        id="navbar" 
        className={`navbar navbar-light navbar-expand-sm ${siteConfig.navbar_fixed ? 'fixed-top' : 'sticky-top'}`}
      >
        <div className="container">
          {!isHome && (
            <Link className="navbar-brand title font-weight-lighter" href="/">
              {siteConfig.title === "blank" ? (
                <>
                  <span className="font-weight-bold">{siteConfig.first_name}</span>{' '}
                  {siteConfig.middle_name} {siteConfig.last_name}
                </>
              ) : (
                siteConfig.title
              )}
            </Link>
          )}
          {isHome && siteConfig.enable_navbar_social && (
            <div className="navbar-brand social">
              <Social />
            </div>
          )}
          
          <button 
            className="navbar-toggler collapsed ml-auto" 
            type="button" 
            data-toggle="collapse" 
            data-target="#navbarNav"
            aria-controls="navbarNav" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="icon-bar top-bar"></span>
            <span className="icon-bar middle-bar"></span>
            <span className="icon-bar bottom-bar"></span>
          </button>

          <div className="collapse navbar-collapse text-left" id="navbarNav">
            <ul className="navbar-nav ml-auto flex-nowrap">
              <li className={`nav-item ${isHome ? 'active' : ''}`}>
                <Link className="nav-link" href="/">
                  Home
                  {isHome && <span className="sr-only">(current)</span>}
                </Link>
              </li>

              <li className={`nav-item ${pathname === '/mybio' ? 'active' : ''}`}>
                <Link className="nav-link" href="/mybio">
                  About me
                  {pathname === '/mybio' && <span className="sr-only">(current)</span>}
                </Link>
              </li>

              <li className={`nav-item ${pathname === '/projects' ? 'active' : ''}`}>
                <Link className="nav-link" href="/projects">
                  Research
                  {pathname === '/projects' && <span className="sr-only">(current)</span>}
                </Link>
              </li>

              <li className={`nav-item ${pathname === '/publications' ? 'active' : ''}`}>
                <Link className="nav-link" href="/publications">
                  Publications
                  {pathname === '/publications' && <span className="sr-only">(current)</span>}
                </Link>
              </li>

              <li className={`nav-item ${pathname === '/courses' || pathname?.startsWith('/courses/') ? 'active' : ''}`}>
                <Link className="nav-link" href="/courses">
                  Courses
                  {(pathname === '/courses' || pathname?.startsWith('/courses/')) && <span className="sr-only">(current)</span>}
                </Link>
              </li>

              {siteConfig.blog_name && (
                <li className={`nav-item ${isBlog ? 'active' : ''}`}>
                  <Link className="nav-link" href="/blog">
                    {siteConfig.blog_name}
                    {isBlog && <span className="sr-only">(current)</span>}
                  </Link>
                </li>
              )}

              {(siteConfig.cvurl || siteConfig.Resume_link) && (
                <li className={`nav-item ${pathname === '/cv' ? 'active' : ''}`}>
                  <Link className="nav-link" href="/cv">
                    CV
                    {pathname === '/cv' && <span className="sr-only">(current)</span>}
                  </Link>
                </li>
              )}

              {siteConfig.enable_darkmode && (
                <div className="toggle-container">
                  <a id="light-toggle" role="button">
                    <i className="fas fa-moon"></i>
                    <i className="fas fa-sun"></i>
                  </a>
                </div>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
