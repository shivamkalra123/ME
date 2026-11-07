import { Suspense, lazy } from 'react';
import { Activity, ArrowDown, ArrowRight, ArrowUpRight, Boxes, Cloud, Container, GitBranch, GitPullRequest, Layers3, Network, ShieldCheck, Terminal, Workflow } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { ScrollCompanion } from '../components/ScrollCompanion';

const InfrastructureScene = lazy(() => import('../components/InfrastructureScene'));

const focusCards = [
  { icon: Cloud, title: 'Cloud infrastructure', text: 'Cloud environments designed to stay resilient, observable, and easy to operate.', tags: ['AWS', 'Terraform'] },
  { icon: GitBranch, title: 'CI/CD & automation', text: 'Repeatable delivery workflows that take friction out of shipping software.', tags: ['GitHub Actions', 'CI/CD'] },
  { icon: Container, title: 'Containers & platforms', text: 'Practical container and platform foundations for teams and services.', tags: ['Docker', 'Linux'] },
  { icon: ShieldCheck, title: 'Identity & access', text: 'Enterprise identity integrations with SAML, SCIM, and GitHub.', tags: ['SAML', 'SCIM'] },
];

const tools = ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'GitHub Enterprise', 'SAML', 'SCIM', 'Linux'];

const projects = [
  { id: 'local-kubernetes-platform', number: '01', eyebrow: 'KUBERNETES DELIVERY', title: 'Local Kubernetes platform', text: 'A web app and Orders API deployed to Kind with Docker and Helm. Kubernetes runs two API pods behind a Service, with health checks, safe container settings, and rolling updates.', chips: ['Docker', 'Kind', 'Helm', 'Kubernetes'], art: 'platform' },
  { id: 'observability-slo-stack', number: '02', eyebrow: 'OBSERVABILITY & RELIABILITY', title: 'Observability and SLO stack', text: 'A local operations stack that collects API metrics with Prometheus, provisions Grafana, and alerts when the service uses its error budget too quickly.', chips: ['Prometheus', 'Grafana', 'SLOs'], art: 'pipeline' },
  { id: 'secure-config-pipeline', number: '03', eyebrow: 'SECURE DELIVERY', title: 'Secure configuration pipeline', text: 'Kubernetes manifests checked in pull requests with schema validation, Checkov security scans, and Conftest policies for non-root containers and resource limits.', chips: ['GitHub Actions', 'Checkov', 'Conftest'], art: 'terraform' },
];

function ProjectArt({ kind }: { kind: string }) {
  return <div className={`project-art project-art-${kind}`} aria-hidden="true">
    <div className="art-grid" />
    <div className={`project-model project-model-${kind}`}>
      <div className="model-ground" />
      {kind === 'platform' && <>
        <div className="model-server model-server-a">{Array.from({ length: 5 }, (_, i) => <i key={i}><b /></i>)}</div>
        <div className="model-server model-server-b">{Array.from({ length: 5 }, (_, i) => <i key={i}><b /></i>)}</div>
        <div className="model-network-core"><Network size={23} /></div>
        <div className="model-orbit model-orbit-platform" />
      </>}
      {kind === 'pipeline' && <div className="model-pipeline">
        <span className="model-connector connector-one" /><span className="model-connector connector-two" /><span className="model-connector connector-three" />
        <div className="model-node node-commit"><GitPullRequest /></div><div className="model-node node-build"><Terminal /></div><div className="model-node node-package"><Boxes /></div><div className="model-node node-release"><ShieldCheck /></div>
        <span className="model-platform model-base-one" /><span className="model-platform model-base-two" />
      </div>}
      {kind === 'cloud' && <>
        <div className="model-cloud-core"><Cloud size={38} /></div>
        <span className="model-cloud-link cloud-link-one" /><span className="model-cloud-link cloud-link-two" />
        <div className="model-cloud-node cloud-node-one"><Container /></div><div className="model-cloud-node cloud-node-two"><Boxes /></div><div className="model-cloud-node cloud-node-three"><Terminal /></div>
        <div className="model-orbit model-orbit-cloud" />
      </>}
      {kind === 'terraform' && <>
        <div className="model-tf-stack"><span className="tf-layer tf-layer-back" /><span className="tf-layer tf-layer-mid" /><span className="tf-layer tf-layer-front" /><b>T</b></div>
        <div className="model-tf-nodes"><i /><i /><i /><i /></div>
        <div className="model-orbit model-orbit-tf" />
      </>}
    </div>
    <span className="art-caption">INFRASTRUCTURE / {kind.toUpperCase()}</span>
    <span className="art-corner-mark">◈</span>
  </div>;
}

export function HomeScreen() {
  return <div className="portfolio-page">
    <header className="site-header">
      <a className="site-mark" href="#top" aria-label="Shivam Kalra home"><span>SK</span><i /></a>
      <nav aria-label="Main navigation"><a href="#about">About</a><a href="#focus">Expertise</a><a href="#projects">Projects</a></nav>
      <a className="header-contact" href="#contact">Let’s connect <ArrowUpRight size={15} /></a>
    </header>

    <main id="main-content">
      <section className="intro-section" id="top">
        <div className="intro-copy">
          <p className="eyebrow"><span className="status-dot" /> DEVOPS ENGINEER · INDIA</p>
          <h1>Hi, I’m<br /><span>{portfolio.name}</span></h1>
          <p className="intro-tagline">I build the systems<br />behind the software.</p>
          <p className="intro-note">Cloud infrastructure, delivery automation, and platforms that help teams move with confidence.</p>
          <div className="intro-actions"><a className="button-primary" href="#projects">Explore my work <ArrowRight size={16} /></a><a className="text-link" href="#about">A little about me <ArrowDown size={14} /></a></div>
        </div>
        <div className="hero-visual" aria-label="Interactive 3D cloud infrastructure illustration">
          <div className="hero-glow" />
          <Suspense fallback={<div className="scene-loading"><span /><span /><span /></div>}><InfrastructureScene /></Suspense>
          <div className="hero-float-card hero-float-top"><span className="mini-status" /> infrastructure · dependable by design</div>
          <div className="hero-float-card hero-float-bottom"><span>delivery</span><b>repeatable workflows <i>↗</i></b></div>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <div className="discipline-strip scroll-reveal" aria-label="Core disciplines">
        <span className="strip-label">BUILT AROUND</span>
        <div className="discipline-item"><Cloud /><span>Cloud</span></div><i />
        <div className="discipline-item"><Workflow /><span>Delivery</span></div><i />
        <div className="discipline-item"><Layers3 /><span>Platforms</span></div><i />
        <div className="discipline-item"><Activity /><span>Operations</span></div>
        <span className="strip-index">01 — 04</span>
      </div>

      <section className="about-section section-block scroll-reveal" id="about">
        <div className="section-kicker"><span>01</span><i /> A LITTLE ABOUT ME</div>
        <div className="about-grid">
          <h2>Making complex<br />systems feel <em>simple.</em></h2>
          <div className="about-copy"><p>I’m a DevOps Engineer focused on connecting cloud infrastructure, software delivery, and the people behind them.</p><p>My work spans AWS, GitHub Enterprise, CI/CD, containers, Terraform, and identity integrations. I care about clear systems, thoughtful automation, and the small operational details that make a platform dependable.</p><a className="inline-link" href="#focus">What I work with <ArrowRight size={15} /></a></div>
        </div>
        <div className="principles-panel">
          <div className="principles-visual" aria-hidden="true"><div className="principle-orbit orbit-a" /><div className="principle-orbit orbit-b" /><div className="principle-core"><Network size={28} /></div><span className="principle-node node-a" /><span className="principle-node node-b" /><span className="principle-node node-c" /></div>
          <div className="principles-content"><p className="micro-label">A SYSTEMS MINDSET</p><h3>Good infrastructure gives people room to do their best work.</h3><div className="principle-list"><div><span>01</span><b>Make it repeatable</b><small>Automate the steps teams do every day.</small></div><div><span>02</span><b>Design for change</b><small>Build foundations that are clear to evolve.</small></div><div><span>03</span><b>Keep flow visible</b><small>Connect the work from commit to release.</small></div></div></div>
        </div>
      </section>

      <section className="focus-section section-block scroll-reveal" id="focus">
        <div className="section-kicker"><span>02</span><i /> WHERE I ADD VALUE</div>
        <div className="section-heading"><h2>Engineering focus</h2><p>Connected layers of the modern software delivery lifecycle.</p></div>
        <div className="focus-grid">{focusCards.map(({ icon: Icon, title, text, tags }, index) => <article className={`focus-card focus-card-${index + 1}`} key={title}>
          <div className="focus-card-top"><span className="focus-icon"><Icon size={20} strokeWidth={1.5} /></span><span className="card-index">0{index + 1} <i> / 04</i></span></div>
          <h3>{title}</h3><p>{text}</p><div className="focus-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div><span className="card-line" />
        </article>)}</div>
        <div className="systems-ribbon"><div><span className="ribbon-pulse" /> FROM CODE <ArrowRight /></div><div className="ribbon-track"><i /><i /><i /><i /><i /></div><div>TO CLOUD <Cloud /></div><span className="ribbon-caption">A CONNECTED DELIVERY PATH</span></div>
      </section>

      <section className="ecosystem-section scroll-reveal" id="toolkit">
        <div className="ecosystem-glow" />
        <p className="eyebrow">THE TOOLS BEHIND THE WORK</p>
        <h2>Good infrastructure is a team effort.</h2>
        <p className="ecosystem-subtitle">A practical toolkit for building, shipping, and operating software.</p>
        <div className="tool-universe">
        <div className="orbit-side-card orbit-side-left"><span>FOUNDATION</span><b>Cloud &amp; compute</b><i><Cloud /> AWS</i><i><Layers3 /> Terraform</i></div>
        <div className="tool-orbit" aria-label="Technologies: AWS, Terraform, Docker, GitHub Actions, GitHub Enterprise, SAML, SCIM, Linux">
          <div className="orbit-ring orbit-ring-outer" /><div className="orbit-ring orbit-ring-inner" />
          <div className="orbit-core"><span className="core-halo" /><Boxes size={27} strokeWidth={1.4} /><span>DEVOPS</span><small>TOOLKIT</small></div>
          {tools.map((tool, index) => <span className={`orbit-tool orbit-tool-${index + 1}`} key={tool}>{tool}</span>)}
        </div>
        <div className="orbit-side-card orbit-side-right"><span>DELIVERY</span><b>Build &amp; release</b><i><GitBranch /> GitHub</i><i><Container /> Docker</i></div>
        </div>
        <div className="lifecycle-row" aria-label="Plan, build, ship, operate"><span>PLAN</span><i /><span>PROVISION</span><i /><span>BUILD</span><i /><span>SHIP</span><i /><span>OPERATE</span></div>
      </section>

      <section className="projects-section section-block scroll-reveal" id="projects">
        <div className="section-kicker"><span>03</span><i /> SELECTED WORK</div>
        <div className="section-heading"><h2>Things I work on</h2><p>Platforms, automation, and infrastructure in practice.</p></div>
        <div className="project-list">{projects.map((project, index) => <article className={`project-row scroll-reveal ${index % 2 ? 'project-row-reverse' : ''}`} id={project.id} key={project.id}>
          <ProjectArt kind={project.art} />
          <div className="project-copy"><p className="project-eyebrow"><span>{project.number}</span> {project.eyebrow}</p><h3>{project.title}</h3><p className="project-description">{project.text}</p><div className="project-chips">{project.chips.map((chip) => <span key={chip}>{chip}</span>)}</div><a className="project-link" href="#contact">Let’s talk about it <ArrowUpRight size={15} /></a></div>
        </article>)}</div>
      </section>

      <section className="contact-section scroll-reveal" id="contact">
        <div className="contact-glow" />
        <div className="section-kicker"><span>04</span><i /> GET IN TOUCH</div>
        <p className="eyebrow">HAVE A PLATFORM CHALLENGE?</p>
        <h2>Let’s build something<br /><em>reliable.</em></h2>
        <p className="contact-copy">Interested in DevOps, cloud infrastructure, or making delivery smoother? I’d be glad to connect.</p>
        <span className="button-primary contact-button contact-button-placeholder">Add preferred contact link <ArrowUpRight size={16} /></span>
      </section>
    </main>

    <footer className="site-footer"><a className="site-mark" href="#top"><span>SK</span><i /></a><p>Designed with care · Built for reliability</p><a href="#top">Back to top ↑</a></footer>
    <ScrollCompanion />
  </div>;
}
