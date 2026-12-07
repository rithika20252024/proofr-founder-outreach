import { ArrowUpRight, Bookmark, CircleHelp, Compass, FileText, Layers2, Settings2, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export type View = 'discover' | 'saved' | 'drafts';

interface SidebarProps {
  activeView: View;
  savedCount: number;
  draftCount: number;
  onNavigate: (view: View) => void;
  onEditProfile: () => void;
}

const navItems = [
  { view: 'discover' as const, label: 'Discover', icon: Compass },
  { view: 'saved' as const, label: 'Saved founders', icon: Bookmark },
  { view: 'drafts' as const, label: 'Draft notes', icon: FileText },
];

export function Sidebar({ activeView, savedCount, draftCount, onNavigate, onEditProfile }: SidebarProps) {
  const counts = { discover: '04', saved: String(savedCount).padStart(2, '0'), drafts: String(draftCount).padStart(2, '0') };
  return <aside className="sidebar">
    <div className="brand-lockup">
      <a className="brand" href="#discover" onClick={() => onNavigate('discover')} aria-label="Orbit home">
        <span className="brand-mark"><span /></span><span>orbit<span className="brand-period">.</span></span>
      </a>
      <span className="brand-subtitle">Founder discovery &amp; thoughtful outreach</span>
    </div>
    <div className="workspace-chip-row" aria-label="Workspace details">
      <span className="track-chip"><i />Track 01: Founder discovery</span>
      <span className="team-chip">Personal workspace</span>
    </div>
    <div className="workspace-label">YOUR WORKSPACE</div>
    <nav className="side-nav" aria-label="Workspace">
      {navItems.map(({ view, label, icon: Icon }) => <button key={view} className={`nav-item ${activeView === view ? 'active' : ''}`} onClick={() => onNavigate(view)} aria-current={activeView === view ? 'page' : undefined}>
        <Icon size={17} strokeWidth={1.8} /><span>{label}</span><span className="nav-count">{counts[view]}</span>
      </button>)}
    </nav>
    <div className="side-divider" />
    <div className="profile-label-row"><div className="workspace-label">YOUR PROFILE</div><button className="tiny-icon-button" aria-label="Edit profile" onClick={onEditProfile}><Settings2 size={15} /></button></div>
    <button className="profile-card" onClick={onEditProfile}>
      <span className="avatar">RS</span><span className="profile-copy"><strong>Rithika S</strong><small>Computer Science · VIT</small></span><ArrowUpRight size={14} className="profile-arrow" />
    </button>
    <div className="profile-tags"><span>Python</span><span>Machine learning</span><span>Data</span><span>React</span></div>
    <div className="side-bottom">
      <div className="side-note-icon"><Sparkles size={16} /></div>
      <p><strong>Make the first note count.</strong><br />Research first. Your voice always.</p>
      <button className="side-help"><CircleHelp size={13} /> How this demo works</button>
    </div>
  </aside>;
}

export function MobileBrand() {
  return <motion.div className="mobile-brand" initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}>
    <span className="brand-mark"><span /></span><span>orbit<span className="brand-period">.</span></span>
  </motion.div>;
}
