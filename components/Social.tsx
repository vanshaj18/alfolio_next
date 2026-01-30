import { siteConfig } from '@/lib/config';

export default function Social() {
  return (
    <>
      {siteConfig.email && (
        <a href={`mailto:${siteConfig.email}`} title="email">
          <i className="fas fa-envelope"></i>
        </a>
      )}
      {siteConfig.orcid_id && (
        <a href={`https://orcid.org/${siteConfig.orcid_id}`} title="ORCID">
          <i className="ai ai-orcid"></i>
        </a>
      )}
      {siteConfig.scholar_userid && (
        <a href={`https://scholar.google.com/citations?user=${siteConfig.scholar_userid}`} title="Google Scholar">
          <i className="ai ai-google-scholar"></i>
        </a>
      )}
      {siteConfig.research_gate_profile && (
        <a href={`https://www.researchgate.net/profile/${siteConfig.research_gate_profile}/`} title="ResearchGate">
          <i className="ai ai-researchgate"></i>
        </a>
      )}
      {siteConfig.github_username && (
        <a href={`https://github.com/${siteConfig.github_username}`} title="GitHub">
          <i className="fab fa-github"></i>
        </a>
      )}
      {siteConfig.linkedin_username && (
        <a href={`https://www.linkedin.com/in/${siteConfig.linkedin_username}`} title="LinkedIn">
          <i className="fab fa-linkedin"></i>
        </a>
      )}
      {siteConfig.instagram_username && (
        <a href={`https://instagram.com/${siteConfig.instagram_username}/`} title="Instagram">
          <i className="fab fa-instagram"></i>
        </a>
      )}
      {siteConfig.medium_username && (
        <a href={`https://medium.com/@${siteConfig.medium_username}`} title="Medium">
          <i className="fab fa-medium"></i>
        </a>
      )}
      {siteConfig.facebook_id && (
        <a href={`https://facebook.com/${siteConfig.facebook_id}`} title="Facebook">
          <i className="fab fa-facebook"></i>
        </a>
      )}
    </>
  );
}
