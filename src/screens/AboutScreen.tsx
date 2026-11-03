import { useState } from 'react';
import { ChevronDown, ChevronRight, FileCode2, Folder, FolderOpen, Mail, Phone, UserRound } from 'lucide-react';
import { experience, portfolio } from '../data/portfolio';

type FileId = 'profile' | 'focus' | 'experience';
const files: { id: FileId; name: string; icon: typeof FileCode2 }[] = [
  { id: 'profile', name: 'profile.md', icon: FileCode2 },
  { id: 'focus', name: 'focus.yaml', icon: FileCode2 },
  { id: 'experience', name: 'experience.md', icon: FileCode2 },
];

function FocusCode() { return <><CodeLine number={1}><span className="syntax-purple">focus:</span></CodeLine>{portfolio.focus.map((item, i) => <CodeLine key={item} number={i + 2}><span className="syntax-green">-</span> {item}</CodeLine>)}</>; }
function CodeLine({ number, children }: { number: number; children: React.ReactNode }) { return <div className="code-line"><span className="line-number">{number.toString().padStart(2, '0')}</span><code>{children}</code></div>; }

export function AboutScreen() {
  const [activeFile, setActiveFile] = useState<FileId>('profile');
  const [expanded, setExpanded] = useState(true);
  const active = files.find((item) => item.id === activeFile)!;
  return <div className="editor-layout">
    <aside className="file-sidebar" aria-label="Profile files">
      <button className="tree-heading" onClick={() => setExpanded(!expanded)} aria-expanded={expanded}>{expanded ? <ChevronDown /> : <ChevronRight />}<FolderOpen /> <span>personal-info</span></button>
      {expanded && <div className="tree-children">{files.map(({ id, name, icon: Icon }) => <button key={id} className={activeFile === id ? 'tree-file selected' : 'tree-file'} onClick={() => setActiveFile(id)}><Icon /><span>{name}</span></button>)}</div>}
      {expanded && <div className="tree-file resume-file" aria-label="Resume download unavailable until a verified PDF is added"><FileCode2 /><span>resume.pdf</span><small>add PDF</small></div>}
      <div className="tree-heading tree-static"><ChevronDown /><Folder /><span>contacts</span></div>
      <div className="contact-tree"><span><Mail /> professional email to add</span><span><Phone /> contact details to add</span></div>
    </aside>
    <section className="editor-main">
      <div className="editor-tabs"><span>personal-info</span><div><active.icon /><span>{active.name}</span><button aria-label="Close current file">×</button></div></div>
      <div className="editor-panes">
        <article className="code-pane" aria-label={`${active.name} content`}>
          {activeFile === 'profile' && <div className="code-content">
            <CodeLine number={1}><span className="syntax-muted">/**</span></CodeLine>
            <CodeLine number={2}><span className="syntax-muted">* About {portfolio.name}</span></CodeLine>
            <CodeLine number={3}><span className="syntax-muted">* {portfolio.role} — cloud, CI/CD, and infrastructure automation.</span></CodeLine>
            <CodeLine number={4}><span className="syntax-muted">* Working across platforms, pipelines, and identity integrations.</span></CodeLine>
            <CodeLine number={5}><span className="syntax-muted">* Project notes below are candidates to validate.</span></CodeLine>
            <CodeLine number={6}><span className="syntax-muted">*/</span></CodeLine>
            <CodeLine number={7}><span className="syntax-blue">const</span> {`{ name, role }`} = profile;</CodeLine>
            <CodeLine number={8}><span className="syntax-blue">export default</span> {`{ name, role }`};</CodeLine>
          </div>}
          {activeFile === 'focus' && <div className="code-content"><FocusCode /></div>}
          {activeFile === 'experience' && <div className="code-content timeline-code">
            <CodeLine number={1}><span className="syntax-purple">experience:</span></CodeLine>
            {experience.map((entry, i) => <div className="timeline-code-item" key={entry.role}><span className="line-number">{String(i + 2).padStart(2, '0')}</span><div><b>{entry.role}</b><p>{entry.dates}</p><p>{entry.detail}</p></div></div>)}
            <p className="pending-note">// Replace these prompts with verified experience.</p>
          </div>}
        </article>
        <aside className="snippet-pane">
          <div className="snippet-header"><span className="pane-mark"/><span>PROFILE // SUMMARY</span></div>
          <div className="snippet-card"><div className="snippet-title"><UserRound /><div><b>{portfolio.name}</b><span>{portfolio.role}</span></div><small>SUMMARY</small></div><div className="snippet-body"><p><span className="syntax-purple">role:</span> {portfolio.role}</p><p><span className="syntax-purple">focus:</span> cloud engineering</p><p><span className="syntax-purple">platforms:</span> GitHub Enterprise, AWS</p><p><span className="syntax-purple">delivery:</span> CI/CD, automation</p><p><span className="syntax-purple">identity:</span> SAML / SCIM</p></div><div className="snippet-footer">Verified experience and project details can be added here.</div></div>
          <div className="snippet-card secondary-snippet"><div className="snippet-header"><span className="pane-mark"/><span>EXPERIENCE // TIMELINE</span></div><p>Work history has not been supplied yet. The timeline file is ready for confirmed roles and dates.</p><button onClick={() => setActiveFile('experience')}>open experience.md <span>↗</span></button></div>
        </aside>
      </div>
    </section>
  </div>;
}
