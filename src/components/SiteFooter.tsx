import { site } from '../config/site';

export function SiteFooter() {
  return (
    <footer className="wrap" style={{ paddingBlock: '28px 40px', borderTop: '1px solid var(--rule)' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 16,
          fontSize: 14,
          color: 'var(--ink-soft)',
        }}
      >
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span style={{ display: 'flex', gap: 24 }}>
          <a href={site.links.contact}>Contact</a>
          <a href={site.links.linkedin} rel="noopener noreferrer">
            LinkedIn
          </a>
        </span>
      </div>
    </footer>
  );
}
