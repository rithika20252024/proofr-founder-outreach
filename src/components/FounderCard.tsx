import { ArrowDownRight, ArrowUpRight, Bookmark, MapPin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import type { Founder } from '../data/founders';

interface FounderCardProps {
  founder: Founder;
  saved: boolean;
  index: number;
  onSave: (id: Founder['id']) => void;
  onOpen: (founder: Founder) => void;
}

export function FounderCard({ founder, saved, index, onSave, onOpen }: FounderCardProps) {
  return <motion.article className={`founder-card category-${founder.category.toLowerCase()}`} layout
    initial={{ opacity: 0, y: 16, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -10, scale: .985 }}
    transition={{ duration: .32, delay: Math.min(index * .055, .22), ease: [0.22, 1, 0.36, 1] }}>
    <div className="card-topline"><span className="company-mark">{founder.mark}</span><span className="category-label"><i />{founder.category === 'AI' ? 'AI & MACHINE LEARNING' : founder.category === 'Health' ? 'HEALTH TECH' : 'DATA PRODUCTS'}</span><button className={`bookmark ${saved ? 'saved' : ''}`} onClick={() => onSave(founder.id)} aria-label={saved ? `Remove ${founder.name} from saved` : `Save ${founder.name}`} aria-pressed={saved}><Bookmark size={17} fill={saved ? 'currentColor' : 'none'} /></button></div>
    <div className="card-person"><div><h3>{founder.name}</h3><p>{founder.role} <span>at</span> <strong>{founder.company}</strong></p></div><div className="fit-meter" title="Profile fit estimate"><strong>{founder.score}</strong><span>%</span><small>FIT</small></div></div>
    <div className="person-location"><MapPin size={12} />{founder.location}<span className="location-dot">·</span>Founded {founder.founded}</div>
    <p className="card-description">{founder.description}</p>
    <div className="match-insight"><Sparkles size={14} /><span>{founder.why}</span></div>
    <div className="tag-row">{founder.tags.map((tag, tagIndex) => <span className={`tag ${tagIndex === 0 ? 'tag-primary' : ''}`} key={tag}>{tag}</span>)}</div>
    <div className="card-footer"><a className="source-link" href={founder.source} target="_blank" rel="noopener noreferrer">Research source <ArrowUpRight size={13} /></a><button className="view-button" onClick={() => onOpen(founder)}>Explore profile <ArrowDownRight size={15} /></button></div>
  </motion.article>;
}
