import { siteConfig } from '@/lib/config';
import { cvConfig } from '@/lib/cv_config'

// Reusable Block Component
import { ReactNode } from 'react';

interface CVBlockProps {
  title: ReactNode;
  children: ReactNode;
}

const CVBlock = ({ title, children }: CVBlockProps) => (
  <section className="cv-block mb-5">
    <h3
      className="cv-section-title border-bottom pb-2 mb-3 font-weight-bold text-uppercase"
      style={{ letterSpacing: '1px', fontSize: '1.2rem' }}
    >
      {title}
    </h3>
    <div className="cv-content">
      {children}
    </div>
  </section>
);

export default function CV() {
  const cvUrl = siteConfig.cvurl || siteConfig.Resume_link;

  return (
    <div className="post container py-4">
      {/* Header Block */}
      <header className="post-header mb-5 d-flex justify-content-between align-items-end">
        <div>
          <h1 className="post-title display-4 font-weight-bold mb-0">CV</h1>
          <p className="lead text-muted">{cvConfig.first_name} {cvConfig.last_name}</p>
        </div>
        {cvUrl && (
          <a href={cvUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">
            <i className="fas fa-file-pdf mr-2"></i> PDF Version
          </a>
        )}
      </header>

      <article className="cv-main">
        {/* Profile Block */}
        <CVBlock title="Research Profile">
          <p className="text-justify">{cvConfig.summary}</p>
          <div className="d-flex flex-wrap mt-2">
            {cvConfig.interests.map((item) => (
              <span key={item} className="badge badge-secondary mr-2 mb-2 p-2">{item}</span>
            ))}
          </div>
        </CVBlock>

        {/* Education Block */}
        <CVBlock title="Education">
          {cvConfig.education.map((edu, idx) => (
            <div key={idx} className="mb-3">
              <div className="d-flex justify-content-between font-weight-bold">
                <span>{edu.degree}</span>
                <span>{edu.period}</span>
              </div>
              <div className="text-muted">{edu.institution}</div>
              <small className="d-block mt-1">{edu.details}</small>
            </div>
          ))}
        </CVBlock>

        {/* Publications Block */}
        <CVBlock title="Selected Publications">
          {cvConfig.publications.map((pub, idx) => (
            <div key={idx} className="mb-3">
              <div className="font-weight-bold">{pub.title}</div>
              <div className="small text-muted">{pub.authors.join(', ')}</div>
              <div className="text-primary small font-italic">{pub.journal} • {pub.year}</div>
            </div>
          ))}
        </CVBlock>

        {/* Work Expericnce*/}
        <CVBlock title="Work Experience">
          {cvConfig.work_experience.map((work, idx) => (
            <div key={idx} className="mb-4">
              <div className="d-flex justify-content-between align-items-baseline">
                <h5 className="mb-0 font-weight-bold" style={{ color: 'var(--global-theme-color)' }}>
                  {work.title}
                </h5>
                <span className="text-muted small font-italic">{work.period}</span>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary font-weight-medium">{work.company}</span>
                <span className="small text-muted">{work.location}</span>
              </div>
              <p className="small mb-2" style={{ lineHeight: '1.4' }}>{work.description}</p>
              <ul className="pl-3 mb-0">
                {work.responsibilities.map((resp, rIdx) => (
                  <li key={rIdx} className="small text-muted mb-1">
                    {resp}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </CVBlock>

        {/* Projects Block */}
        <CVBlock title="Research & Development">
          {cvConfig.projects.map((proj, idx) => (
            <div key={idx} className="mb-4">
              <div className="d-flex justify-content-between">
                <strong>{proj.name}</strong>
                <span className="badge badge-outline-info">{proj.status}</span>
              </div>
              <p className="small my-1">{proj.description}</p>
              <div className="text-muted small"><strong>Stack:</strong> {proj.technologies.join(', ')}</div>
            </div>
          ))}
        </CVBlock>

        {/* Technical Skills Block */}
        <CVBlock title="Technical Expertise">
          <div className="row">
            {Object.entries(cvConfig.skills).map(([category, items]) => (
              <div key={category} className="col-md-6 mb-3">
                <h6 className="text-uppercase text-muted small font-weight-bold">{category}</h6>
                <p className="small">{items.join(' • ')}</p>
              </div>
            ))}
          </div>
        </CVBlock>

        {/* Outreach & Associations Block (Two Column) */}
        <div className="row">
          <div className="col-lg-6">
            <CVBlock title="Outreach">
              {cvConfig.outreach.map((item, idx) => (
                <div key={idx} className="mb-3">
                  <div className="font-weight-bold">{item.role}</div>
                  <div className="small">{item.organization}</div>
                  <p className="text-muted small italic">{item.description}</p>
                </div>
              ))}
            </CVBlock>
          </div>
          <div className="col-lg-6">
            <CVBlock title="Professional Affiliations">
              {cvConfig.associations.map((item, idx) => (
                <div key={idx} className="mb-2">
                  <div className="font-weight-bold small">{item.org}</div>
                  <div className="text-muted small">{item.role} | {item.period}</div>
                </div>
              ))}
            </CVBlock>
          </div>
        </div>

        {/* PDF Viewer Block */}
        <CVBlock title="Full Document Viewer">
          {cvUrl ? (
            <div className="border rounded overflow-hidden shadow-sm" style={{ height: '700px' }}>
              <iframe src={cvUrl} width="100%" height="100%" style={{ border: 'none' }} title="Full CV" />
            </div>
          ) : (
            <p className="text-muted font-italic">CV download not available.</p>
          )}
        </CVBlock>
      </article>
    </div>
  );
}