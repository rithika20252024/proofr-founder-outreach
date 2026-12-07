import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { Activity, ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronDown, CircleHelp, Copy, Database, FileText, Filter, Globe2, Layers3, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { FounderCard } from './components/FounderCard';
import { MobileBrand, Sidebar, type View } from './components/Sidebar';
import { Overlay } from './components/Overlay';
import { founderById, founders, type Founder, type FounderId } from './data/founders';

type CategoryFilter = 'All' | 'AI' | 'Data' | 'Health';
interface Draft { id: FounderId; subject: string; body: string; updatedAt: string; }
interface Profile { interests: string; skills: string; }

const FILTERS: CategoryFilter[] = ['All', 'AI', 'Data', 'Health'];
const DEFAULT_PROFILE: Profile = {
  interests: 'Applied AI, useful machine learning, and data products built for real people.',
  skills: 'Python, machine learning, data analysis, React',
};

function readStorage<T>(key: string, fallback: T, validate: (value: unknown) => value is T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validate(parsed) ? parsed : fallback;
  } catch { return fallback; }
}

function readText(key: string, fallback: string): string {
  try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; }
}

function writeStorage(key: string, value: unknown): void {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage can be disabled by the browser. */ }
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function readSaved(): Set<FounderId> {
  const validIds = new Set(founders.map(({ id }) => id));
  const current = readStorage<string[] | null>('orbit-saved-v1', null, isStringArray);
  const ids = current ?? readStorage<string[]>('orbit-saved', [], isStringArray);
  return new Set(ids.filter((id): id is FounderId => validIds.has(id as FounderId)));
}

function isDraftArray(value: unknown): value is Draft[] {
  return Array.isArray(value) && value.every((item) => item && typeof item === 'object'
    && 'id' in item && typeof item.id === 'string' && founderById.has(item.id as FounderId)
    && 'subject' in item && typeof item.subject === 'string'
    && 'body' in item && typeof item.body === 'string'
    && 'updatedAt' in item && typeof item.updatedAt === 'string');
}

function isProfile(value: unknown): value is Profile {
  return !!value && typeof value === 'object' && 'interests' in value && typeof value.interests === 'string'
    && 'skills' in value && typeof value.skills === 'string';
}

function readProfile(): Profile {
  const current = readStorage<Profile | null>('orbit-profile-v1', null, isProfile);
  if (current) return current;
  return {
    interests: readText('orbit-interest', DEFAULT_PROFILE.interests),
    skills: readText('orbit-skills', DEFAULT_PROFILE.skills),
  };
}

function makeDraft(founder: Founder, profile: Profile): Draft {
  const firstName = founder.name.split(' ')[0] ?? founder.name;
  const opening = founder.description.split('.')[0] ?? founder.description;
  const focus = founder.focus.split('·')[0]?.trim() ?? founder.focus;
  return {
    id: founder.id,
    subject: `A student curious about ${focus}`,
    body: `Hi ${firstName},\n\nI’m Rithika, a third-year Computer Science student at VIT interested in ${profile.interests.toLowerCase()}\n\nI came across ${founder.company} while learning about ${founder.focus.toLowerCase()}. ${opening}. I’m curious about how your team thinks about building this for people in India.\n\nI’ve been building my foundation in Python, machine learning, and data work, and I’d love to learn from your experience. If you have 15 minutes sometime, I’d be grateful for a short conversation.\n\nWarmly,\nRithika`,
    updatedAt: new Date().toISOString(),
  };
}

function readDrafts(): Draft[] {
  const current = readStorage<Draft[] | null>('orbit-drafts-v1', null, isDraftArray);
  if (current) return current;
  const legacyIds = readStorage<string[]>('orbit-drafts', [], isStringArray);
  const legacyProfile = readProfile();
  return legacyIds.flatMap((id) => {
    const founder = founderById.get(id as FounderId);
    return founder ? [makeDraft(founder, legacyProfile)] : [];
  });
}

function App() {
  const [activeView, setActiveView] = useState<View>('discover');
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [query, setQuery] = useState('');
  const [saved, setSaved] = useState<Set<FounderId>>(readSaved);
  const [drafts, setDrafts] = useState<Draft[]>(readDrafts);
  const [profile, setProfile] = useState<Profile>(readProfile);
  const [editingProfile, setEditingProfile] = useState(false);
  const [detailFounder, setDetailFounder] = useState<Founder | null>(null);
  const [draftEditor, setDraftEditor] = useState<Draft | null>(null);
  const [helpOpen, setHelpOpen] = useState(false);
  const [toast, setToast] = useState('');
  const [copied, setCopied] = useState(false);
  const [profileForm, setProfileForm] = useState<Profile>(profile);
  const searchRef = useRef<HTMLInputElement>(null);
  const toastTimeout = useRef<number | undefined>(undefined);

  useEffect(() => { writeStorage('orbit-saved-v1', [...saved]); }, [saved]);
  useEffect(() => { writeStorage('orbit-drafts-v1', drafts); }, [drafts]);
  useEffect(() => { writeStorage('orbit-profile-v1', profile); }, [profile]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' || event.key === '/' && !['INPUT', 'TEXTAREA'].includes((event.target as HTMLElement).tagName)) {
        event.preventDefault(); searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  useEffect(() => () => { if (toastTimeout.current) window.clearTimeout(toastTimeout.current); }, []);
  useEffect(() => {
    if (!toast) return;
    toastTimeout.current = window.setTimeout(() => setToast(''), 2400);
    return () => { if (toastTimeout.current) window.clearTimeout(toastTimeout.current); };
  }, [toast]);

  const visibleFounders = useMemo(() => {
    const pool = activeView === 'saved' ? founders.filter((founder) => saved.has(founder.id)) : founders;
    const term = query.trim().toLowerCase();
    return pool.filter((founder) => {
      const matchesCategory = filter === 'All' || founder.category === filter || founder.tags.some((tag) => tag.toLowerCase().includes(filter.toLowerCase()));
      const searchText = `${founder.name} ${founder.company} ${founder.tags.join(' ')} ${founder.focus} ${founder.location}`.toLowerCase();
      return matchesCategory && (!term || searchText.includes(term));
    });
  }, [activeView, filter, query, saved]);

  const savedAverage = saved.size ? Math.round(founders.filter((founder) => saved.has(founder.id)).reduce((sum, founder) => sum + founder.score, 0) / saved.size) : 0;

  function notify(message: string) { setToast(message); }
  function navigate(view: View) { setActiveView(view); setFilter('All'); setQuery(''); }
  function toggleSave(id: FounderId) {
    const alreadySaved = saved.has(id);
    setSaved((current) => { const next = new Set(current); alreadySaved ? next.delete(id) : next.add(id); return next; });
    notify(alreadySaved ? 'Removed from your saved list' : 'Added to your saved list');
  }
  function openDraft(founder: Founder, existing?: Draft) {
    const draft = existing ?? drafts.find((item) => item.id === founder.id) ?? makeDraft(founder, profile);
    setDrafts((current) => current.some((item) => item.id === founder.id) ? current : [...current, draft]);
    setDetailFounder(null); setDraftEditor(draft); setCopied(false);
  }
  function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!draftEditor) return;
    const updated = { ...draftEditor, updatedAt: new Date().toISOString() };
    setDrafts((current) => [updated, ...current.filter((item) => item.id !== updated.id)]);
    setDraftEditor(updated); notify('Draft saved in this browser');
  }
  function updateDraft(field: 'subject' | 'body', value: string) {
    setDraftEditor((current) => current ? { ...current, [field]: value } : current);
  }
  async function copyDraft() {
    if (!draftEditor) return;
    try {
      await navigator.clipboard.writeText(`Subject: ${draftEditor.subject}\n\n${draftEditor.body}`);
      setCopied(true); notify('Draft copied to clipboard');
    } catch { notify('Clipboard access is unavailable in this browser'); }
  }
  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setProfile(profileForm); setEditingProfile(false); notify('Profile updated');
  }

  const currentTitle = activeView === 'saved' ? 'Saved founders' : activeView === 'drafts' ? 'Your draft notes' : 'Find your people.';
  const averageScore = Math.round(founders.reduce((sum, founder) => sum + founder.score, 0) / founders.length);

  return <MotionConfig reducedMotion="user"><div className="app-shell">
    <Sidebar activeView={activeView} savedCount={saved.size} draftCount={drafts.length} onNavigate={navigate} onEditProfile={() => { setProfileForm(profile); setEditingProfile(true); }} />
    <main className="main-content">
      <header className="topbar">
        <MobileBrand />
        <div className="breadcrumb"><span>Workspace</span><span className="crumb-divider">/</span><strong>{activeView === 'discover' ? 'Discover' : activeView === 'saved' ? 'Saved' : 'Drafts'}</strong></div>
        <div className="top-actions"><span className="sample-badge"><i />SAMPLE DATA</span><button className="top-icon" aria-label="How the demo works" onClick={() => setHelpOpen(true)}><CircleHelp size={16} /></button><span className="avatar avatar-small">RS</span></div>
      </header>

      {activeView === 'discover' && <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot" />A SMALL, RESEARCHED STARTING LIST <span className="eyebrow-date">· DEC 2026</span></div>
          <h1>Find your <em>people.</em></h1><p>A few thoughtful conversations can change the shape of your career.<br className="desktop-break" /> Start with founders building things you care about.</p>
          <div className="hero-meta"><span><ShieldCheck size={14} /> Each profile has a research source</span><span className="meta-separator" /><span><Layers3 size={14} /> Built around your interests</span></div>
        </div>
        <div className="hero-graphic" aria-hidden="true">
          <motion.div className="hero-orbit orbit-outer" animate={{ rotate: 360 }} transition={{ duration: 64, repeat: Infinity, ease: 'linear' }}><span className="orbit-star star-one">✳</span><span className="orbit-star star-two">✦</span></motion.div>
          <motion.div className="hero-orbit orbit-inner" animate={{ rotate: -360 }} transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}><span className="orbit-dot dot-one" /><span className="orbit-dot dot-two" /></motion.div>
          <motion.div className="hero-core" animate={{ y: [0, -5, 0], scale: [1, 1.025, 1] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}><Sparkles size={30} strokeWidth={1.4} /><span>curiosity</span></motion.div>
          <span className="graphic-label label-common">common ground</span><span className="graphic-label label-learning">good questions</span>
        </div>
        <div className="hero-index"><span>01</span><i /> <span>04</span></div>
      </section>}

      {activeView === 'saved' && <section className="page-heading"><div><button className="back-link" onClick={() => navigate('discover')}><ArrowLeft size={14} /> Back to discovery</button><div className="eyebrow"><span className="eyebrow-dot" />YOUR SHORTLIST</div><h1>{currentTitle}<span className="title-period">.</span></h1><p>Profiles you want to come back to. Your shortlist is saved in this browser.</p></div><div className="heading-stamp"><Bookmark size={19} /><strong>{String(saved.size).padStart(2, '0')}</strong><span>saved</span></div></section>}
      {activeView === 'drafts' && <section className="page-heading"><div><button className="back-link" onClick={() => navigate('discover')}><ArrowLeft size={14} /> Back to discovery</button><div className="eyebrow"><span className="eyebrow-dot" />YOUR WORK IN PROGRESS</div><h1>{currentTitle}<span className="title-period">.</span></h1><p>Editable starting points for a genuine note. Nothing is sent from this demo.</p></div><div className="heading-stamp"><FileText size={19} /><strong>{String(drafts.length).padStart(2, '0')}</strong><span>drafts</span></div></section>}

      <section className="stats-row" aria-label="Workspace overview">
        <div className="stat-card stat-feature"><span className="stat-icon violet"><Sparkles size={17} /></span><div><small>CURATED PROFILES</small><strong>04</strong><span>Across 3 product areas</span></div><span className="stat-sparkline" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span></div>
        <div className="stat-card"><span className="stat-icon mint"><Activity size={17} /></span><div><small>AVERAGE PROFILE FIT</small><strong>{activeView === 'saved' ? (savedAverage || '—') : averageScore}<em>{activeView === 'saved' && !savedAverage ? '' : '%'}</em></strong><span>Signals from your profile</span></div></div>
        <div className="stat-card"><span className="stat-icon sand"><Globe2 size={17} /></span><div><small>FOUNDER LOCATIONS</small><strong>02</strong><span>In India</span></div></div>
        <div className="stat-card stat-privacy"><span className="privacy-icon"><ShieldCheck size={17} /></span><div><small>PRIVATE BY DESIGN</small><strong>Local first</strong><span>Saved on this device only</span></div></div>
      </section>

      <section className="profile-banner">
        <div className="banner-symbol"><Sparkles size={17} /></div><div className="banner-copy"><strong>Your profile is the starting point</strong><span>Matches are explained using the skills and interests you share.</span></div>
        <button className="banner-edit" onClick={() => { setProfileForm(profile); setEditingProfile(true); }}>Edit profile <ArrowUpRight size={14} /></button><div className="banner-divider" /><span className="banner-match"><b>{averageScore}<span>%</span></b><small>profile<br />fit avg.</small></span>
      </section>

      <section className="directory-section">
        <div className="section-heading"><div><div className="eyebrow eyebrow-muted">{activeView === 'saved' ? 'YOUR PERSONAL SHORTLIST' : activeView === 'drafts' ? 'READY WHEN YOU ARE' : 'START WITH CURIOSITY'}</div><h2>{activeView === 'drafts' ? 'Choose a note to refine' : activeView === 'saved' ? 'The people you’ve saved' : 'People to learn from'} <span className="result-count">{String(activeView === 'drafts' ? drafts.length : visibleFounders.length).padStart(2, '0')}</span></h2></div>
          {activeView === 'discover' && <button className="sort-control" onClick={() => notify('Profiles are ordered by profile fit')}><Filter size={14} /> Best fit <ChevronDown size={14} /></button>}
        </div>

        {activeView === 'drafts' ? <div className="draft-list">
          {drafts.length ? <AnimatePresence initial={false}>{drafts.map((draft, index) => {
            const founder = founderById.get(draft.id); if (!founder) return null;
            return <motion.button layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -12 }} transition={{ delay: index * .04 }} className="draft-list-item" key={draft.id} onClick={() => openDraft(founder, draft)}>
              <span className={`company-mark mini-mark category-${founder.category.toLowerCase()}`}>{founder.mark}</span><span className="draft-list-copy"><strong>{draft.subject || `A note to ${founder.name}`}</strong><small>For {founder.name} · {founder.company} <i>·</i> {new Date(draft.updatedAt).toLocaleDateString()}</small><span>{draft.body.slice(0, 116).replace(/\n/g, ' ')}…</span></span><ArrowRight size={16} />
            </motion.button>;
          })}</AnimatePresence> : <EmptyState icon={<FileText size={19} />} title="Your first note starts with a profile" message="Open a founder profile and choose “Draft a note” to make an editable starting point." action="Explore founders" onAction={() => navigate('discover')} />}
        </div> : <>
          <div className="directory-toolbar">
            <label className="search-box"><Search size={16} /><input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search people, companies, or skills" aria-label="Search founders, companies, or skills" /><kbd>⌘ K</kbd></label>
            <div className="filter-tabs" role="group" aria-label="Filter by product area">{FILTERS.map((item) => <button key={item} onClick={() => setFilter(item)} className={`filter-tab ${filter === item ? 'selected' : ''}`} aria-pressed={filter === item}>{item === 'All' ? 'All matches' : item === 'AI' ? 'AI & ML' : item === 'Health' ? 'Health tech' : 'Data'}{item === 'All' && <span>04</span>}</button>)}</div>
          </div>
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleFounders.length ? <motion.div className="founder-grid" layout>{visibleFounders.map((founder, index) => <FounderCard key={founder.id} founder={founder} saved={saved.has(founder.id)} index={index} onSave={toggleSave} onOpen={setDetailFounder} />)}</motion.div>
              : <EmptyState icon={<Search size={19} />} title={activeView === 'saved' && saved.size === 0 ? 'Your shortlist is ready to begin' : 'No profiles found'} message={activeView === 'saved' && saved.size === 0 ? 'Save a founder from discovery and they’ll show up here for later.' : 'Try another search or clear the filters to see all matches.'} action={activeView === 'saved' ? 'Explore founders' : 'Clear filters'} onAction={() => activeView === 'saved' ? navigate('discover') : (setQuery(''), setFilter('All'))} />}
          </AnimatePresence>
        </>}
      </section>

      <footer className="app-footer"><div><span className="footer-mark">o.</span><span>Orbit is a product concept for intentional career conversations.</span></div><span><Database size={13} /> Demo profiles · Browser-only saves · No email is sent</span></footer>
    </main>

    <Overlay open={Boolean(detailFounder)} onClose={() => setDetailFounder(null)} label="Founder profile">
      {detailFounder && <div className="profile-detail"><div className="detail-topline"><span className="eyebrow eyebrow-muted">RESEARCHED PROFILE <span className="source-check"><Check size={12} /> SOURCE LINKED</span></span><span className="detail-profile-fit">{detailFounder.score}%<small>PROFILE FIT</small></span></div>
        <div className="detail-person"><span className={`company-mark detail-mark category-${detailFounder.category.toLowerCase()}`}>{detailFounder.mark}</span><div><h2>{detailFounder.name}</h2><p>{detailFounder.role} <span>at</span> <strong>{detailFounder.company}</strong></p><small><Globe2 size={12} /> {detailFounder.location} <i>·</i> Founded {detailFounder.founded}</small></div></div>
        <div className="detail-section"><div className="detail-section-title"><span className="detail-section-number">01</span><h3>What they’re building</h3></div><p>{detailFounder.description}</p><div className="focus-chip"><Layers3 size={13} />{detailFounder.focus}</div></div>
        <div className="detail-section match-section"><div className="detail-section-title"><span className="detail-section-number">02</span><h3>Why it could connect</h3></div><p>{detailFounder.why}</p><div className="tag-row">{detailFounder.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div>
        <a className="detail-source" href={detailFounder.source} target="_blank" rel="noopener noreferrer"><span><ShieldCheck size={15} /> {detailFounder.sourceLabel}</span><span>Open source <ArrowUpRight size={14} /></span></a>
        <div className="detail-actions"><button className="button-outline" onClick={() => toggleSave(detailFounder.id)}>{saved.has(detailFounder.id) ? 'Saved for later' : 'Save profile'}</button><button className="button-primary" onClick={() => openDraft(detailFounder)}><FileText size={15} /> Draft a note <ArrowRight size={14} /></button></div>
      </div>}
    </Overlay>

    <Overlay open={Boolean(draftEditor)} onClose={() => setDraftEditor(null)} label="Edit outreach note" className="draft-overlay">
      {draftEditor && <form className="draft-editor" onSubmit={saveDraft}><div className="eyebrow eyebrow-muted">A FIRST NOTE, JUST FOR YOU <span className="draft-unsent"><ShieldCheck size={12} /> NEVER SENT</span></div><h2>Make it sound like you.</h2><p>Edit this starting point, check every detail, and decide if it feels right.</p>
        <label className="field-label">Subject line<input value={draftEditor.subject} onChange={(event) => updateDraft('subject', event.target.value)} /></label>
        <label className="field-label">Your note<textarea rows={13} value={draftEditor.body} onChange={(event) => updateDraft('body', event.target.value)} /></label>
        <div className="draft-context"><Sparkles size={14} /><span>Personalization is based on public company information linked from the profile. Add something specific you read before reaching out.</span></div>
        <div className="draft-actions"><button type="button" className="button-outline" onClick={() => void copyDraft()}>{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy note'}</button><button type="submit" className="button-primary"><Check size={15} /> Save draft</button></div>
      </form>}
    </Overlay>

    <Overlay open={editingProfile} onClose={() => setEditingProfile(false)} label="Edit your profile">
      <form className="profile-editor" onSubmit={saveProfile}><div className="eyebrow eyebrow-muted">YOUR STARTING POINT</div><h2>A little about you.</h2><p>Orbit uses this to explain why a profile may be relevant. It stays in this browser.</p>
        <label className="field-label">What are you curious about?<textarea rows={3} value={profileForm.interests} onChange={(event) => setProfileForm({ ...profileForm, interests: event.target.value })} /></label>
        <label className="field-label">Skills you want to bring<textarea rows={2} value={profileForm.skills} onChange={(event) => setProfileForm({ ...profileForm, skills: event.target.value })} /></label>
        <div className="draft-actions"><button type="button" className="button-outline" onClick={() => setEditingProfile(false)}>Cancel</button><button type="submit" className="button-primary"><Check size={15} /> Save profile</button></div>
      </form>
    </Overlay>

    <Overlay open={helpOpen} onClose={() => setHelpOpen(false)} label="About this Orbit demo"><div className="help-panel"><div className="help-mark"><Sparkles size={20} /></div><div className="eyebrow eyebrow-muted">A THOUGHTFUL OUTREACH CONCEPT</div><h2>Research first.<br /><em>Your voice always.</em></h2><p>Orbit is a front-end concept for discovering Indian startup founders and preparing thoughtful first notes. The profiles are a small sample, not a comprehensive founder database.</p><div className="help-points"><span><ShieldCheck size={16} /><b>Sources included</b><small>Each founder card links to public company or team information.</small></span><span><Database size={16} /><b>Local by default</b><small>Your saved profiles and drafts stay in this browser.</small></span><span><FileText size={16} /><b>You stay in control</b><small>Notes are editable and copy-only. Nothing is sent.</small></span></div><button className="button-primary help-done" onClick={() => setHelpOpen(false)}>Got it <ArrowRight size={15} /></button></div></Overlay>

    <AnimatePresence>{toast && <motion.div className="toast-message" role="status" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><Check size={15} />{toast}<button aria-label="Dismiss message" onClick={() => setToast('')}><X size={14} /></button></motion.div>}</AnimatePresence>
  </div></MotionConfig>;
}

function EmptyState({ icon, title, message, action, onAction }: { icon: React.ReactNode; title: string; message: string; action: string; onAction: () => void }) {
  return <motion.div className="empty-state" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}><span className="empty-icon">{icon}</span><h3>{title}</h3><p>{message}</p><button onClick={onAction}>{action}<ArrowRight size={14} /></button></motion.div>;
}

export default App;
