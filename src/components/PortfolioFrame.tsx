import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navigation, portfolio, type PageId } from '../data/portfolio';

export function PortfolioHeader({ page, onNavigate }: { page: PageId; onNavigate: (id: PageId) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return <>
    <header className="portfolio-header">
      <a className="brand-cell" href="#hello" onClick={() => onNavigate('hello')}>{portfolio.handle}</a>
      <nav className="desktop-tabs" aria-label="Portfolio pages">
        {navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => onNavigate(item.id)} className={page === item.id ? 'tab is-active' : 'tab'} aria-current={page === item.id ? 'page' : undefined}>{item.label}</a>)}
      </nav>
      <button className="mobile-menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <span className={`mobile-active-tab ${menuOpen ? 'mobile-active-hidden' : ''}`}>{navigation.find((item) => item.id === page)?.label}</span>
      <div className={`mobile-menu ${menuOpen ? 'mobile-menu-open' : ''}`} aria-hidden={!menuOpen}>
        <p>// navigate:</p>
        {navigation.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => { onNavigate(item.id); setMenuOpen(false); }}>{item.label}</a>)}
      </div>
    </header>
  </>;
}

function SocialIcon({ type, href, label }: { type: 'x' | 'linkedin' | 'github'; href: string; label: string }) {
  const icon = type === 'x' ? '/figma/x.svg' : type === 'linkedin' ? '/figma/linkedin.svg' : '/figma/github.svg';
  return href ? <a className="social-icon" href={href} target="_blank" rel="noreferrer" aria-label={label}><img src={icon} alt="" width="24" height="24" /></a> : <span className="social-icon social-pending" aria-label={`${label} link to add`} title={`${label} link to add`}><img src={type === 'x' ? '/figma/x-muted.svg' : type === 'linkedin' ? '/figma/linkedin.svg' : '/figma/github-muted.svg'} alt="" width="24" height="24" /></span>;
}

export function PortfolioFooter() {
  return <footer className="portfolio-footer"><div className="social-group"><span className="find-me">find me in:</span><SocialIcon type="x" href={portfolio.social.x} label="X"/><SocialIcon type="linkedin" href={portfolio.social.linkedin} label="LinkedIn"/></div><div className="github-cell"><span>GitHub // link to add</span><SocialIcon type="github" href={portfolio.social.github} label="GitHub"/></div></footer>;
}

export function PageWorkspace({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <section className={`workspace ${className}`} key={className}>{children}</section>;
}
