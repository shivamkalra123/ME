import { useEffect, useState } from 'react';

const sections = [
  { id: 'top', label: 'Intro' },
  { id: 'about', label: 'About' },
  { id: 'focus', label: 'Expertise' },
  { id: 'toolkit', label: 'Toolkit' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export function ScrollCompanion() {
  const [activeSection, setActiveSection] = useState('top');

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = root.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
        root.style.setProperty('--page-progress', `${(progress * 100).toFixed(2)}%`);
        root.style.setProperty('--page-progress-length', `${(progress * 160).toFixed(1)}px`);
        root.style.setProperty('--page-progress-angle', `${(progress * 360).toFixed(1)}deg`);
      });
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const revealTargets = document.querySelectorAll<HTMLElement>('.scroll-reveal');
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealTargets.forEach((element) => element.classList.add('is-revealed'));
    } else {
      root.classList.add('scroll-effects-ready');
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
      revealTargets.forEach((element) => revealObserver.observe(element));

      const sectionObserver = new IntersectionObserver((entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        const active = visible[0]?.target.id;
        if (active) {
          setActiveSection(active);
          const activeNavId = active === 'toolkit' ? 'focus' : active;
          document.querySelectorAll<HTMLAnchorElement>('.site-header nav a').forEach((link) => {
            if (link.hash === `#${activeNavId}`) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      }, { threshold: [0.1, 0.3, 0.55], rootMargin: '-18% 0px -52% 0px' });
      sections.forEach(({ id }) => {
        const section = document.getElementById(id);
        if (section) sectionObserver.observe(section);
      });

      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', updateProgress);
        window.removeEventListener('resize', updateProgress);
        revealObserver.disconnect();
        sectionObserver.disconnect();
        root.classList.remove('scroll-effects-ready');
        root.style.removeProperty('--page-progress');
        root.style.removeProperty('--page-progress-length');
        root.style.removeProperty('--page-progress-angle');
      };
    }

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
      root.style.removeProperty('--page-progress');
      root.style.removeProperty('--page-progress-length');
      root.style.removeProperty('--page-progress-angle');
    };
  }, []);

  const current = sections.find((section) => section.id === activeSection) ?? sections[0];

  return <>
    <div className="page-progress-bar" aria-hidden="true" />
    <aside className="scroll-companion" aria-label={`Page position: ${current.label}`}>
      <div className="companion-track"><span className="companion-track-fill" aria-hidden="true" />
        <a className="companion-object" href="#top" aria-label={`Back to top. Currently viewing ${current.label}`}>
          <span className="companion-orbit" />
          <span className="companion-cube"><i /><i /><i /></span>
        </a>
      </div>
      <span className="companion-label"><b>{String(sections.indexOf(current) + 1).padStart(2, '0')}</b><i />{current.label}</span>
    </aside>
  </>;
}
