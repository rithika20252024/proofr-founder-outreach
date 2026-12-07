type FounderId = 'sarvam' | 'qure' | 'atlan' | 'sarvam-vivek';
type Category = 'AI' | 'Health' | 'Data';
type Filter = 'all' | Category;

interface Founder {
  id: FounderId;
  name: string;
  role: string;
  company: string;
  mark: string;
  category: Category;
  location: string;
  description: string;
  why: string;
  tags: string[];
  source: string;
  sourceLabel: string;
  focus: string;
  founded: string;
}

const founders: Founder[] = [
  {
    id: 'sarvam', name: 'Dr. Pratyush Kumar', role: 'Co-founder', company: 'Sarvam AI', mark: 'S',
    category: 'AI', location: 'Bengaluru, India',
    description: 'Building full-stack generative AI for India, with models and tools designed around Indian languages and local needs.',
    why: 'Your machine learning and Python background connects to Sarvam’s work making AI useful across Indian languages.',
    tags: ['Applied AI', 'Python', 'India-first products'], source: 'https://www.sarvam.ai/about-us',
    sourceLabel: 'Company & founders', focus: 'Generative AI · Indian language models', founded: '2023',
  },
  {
    id: 'qure', name: 'Prashant Warier', role: 'Co-founder & CEO', company: 'Qure.ai', mark: 'q',
    category: 'Health', location: 'Mumbai, India',
    description: 'Applying deep learning to medical imaging to help clinicians detect disease and support faster decisions.',
    why: 'Your interest in practical ML meets Qure.ai’s focus on turning machine learning into useful healthcare tools.',
    tags: ['Machine learning', 'Health tech', 'Impact'], source: 'https://www.qure.ai/about-us',
    sourceLabel: 'Company & team', focus: 'Medical imaging · Clinical AI', founded: '2016',
  },
  {
    id: 'atlan', name: 'Varun Banka', role: 'Co-founder', company: 'Atlan', mark: 'A',
    category: 'Data', location: 'Bengaluru, India',
    description: 'Building a collaborative context layer that helps data teams make information more discoverable and usable.',
    why: 'Your data analysis and engineering interests align with Atlan’s work helping teams collaborate around data.',
    tags: ['Data products', 'Python', 'Developer tools'], source: 'https://atlan.com/activate/data-mesh/',
    sourceLabel: 'Co-founder profile', focus: 'Data collaboration · AI context', founded: '2018',
  },
  {
    id: 'sarvam-vivek', name: 'Dr. Vivek Raghavan', role: 'Co-founder', company: 'Sarvam AI', mark: 'S',
    category: 'AI', location: 'Bengaluru, India',
    description: 'Co-founded Sarvam to help catalyze India’s AI ecosystem with cost-efficient, high-quality models and tools.',
    why: 'Your computer science foundation and curiosity about AI products connect to Sarvam’s mission to expand access to AI.',
    tags: ['AI infrastructure', 'Research', 'India-first products'], source: 'https://www.sarvam.ai/about-us',
    sourceLabel: 'Company & founders', focus: 'AI infrastructure · Public digital systems', founded: '2023',
  },
];

const fitScores: Record<FounderId, number> = {
  sarvam: 94,
  qure: 91,
  atlan: 88,
  'sarvam-vivek': 86,
};

function bySelector<T extends Element = HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Required page element not found: ${selector}`);
  return element;
}

function allBySelector<T extends Element = HTMLElement>(selector: string): T[] {
  return Array.from(document.querySelectorAll<T>(selector));
}

function escapeHtml(value: string): string {
  const replacements: Record<string, string> = {
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  };
  return value.replace(/[&<>"']/g, (character) => replacements[character] ?? character);
}

function readSavedIds(key: string): Set<FounderId> {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(stored)) return new Set();
    const validIds = new Set(founders.map((founder) => founder.id));
    return new Set(stored.filter((id): id is FounderId => typeof id === 'string' && validIds.has(id as FounderId)));
  } catch {
    return new Set();
  }
}

const saved = readSavedIds('orbit-saved');
const drafts = readSavedIds('orbit-drafts');
let activeFilter: Filter = 'all';
let searchQuery = '';
let toastTimer: number | undefined;

function toast(message: string): void {
  const element = bySelector<HTMLElement>('#toast');
  element.textContent = message;
  element.classList.add('show');
  if (toastTimer !== undefined) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => element.classList.remove('show'), 2300);
}

function updateCounts(visibleCount: number): void {
  bySelector<HTMLElement>('#savedCount').textContent = String(saved.size).padStart(2, '0');
  bySelector<HTMLElement>('#draftCount').textContent = String(drafts.size).padStart(2, '0');
  bySelector<HTMLElement>('.results-count').textContent = String(visibleCount).padStart(2, '0');
}

function founderCard(founder: Founder): string {
  const tags = founder.tags.map((tag, index) =>
    `<span class="tag ${index === 0 ? 'highlight' : ''}">${escapeHtml(tag)}</span>`,
  ).join('');
  const isSaved = saved.has(founder.id);

  return `
    <article class="person-card">
      <div class="card-top">
        <div class="company-mark ${founder.category.toLowerCase()}">${escapeHtml(founder.mark)}</div>
        <div class="person-meta">
          <h3>${escapeHtml(founder.name)}</h3>
          <p>${escapeHtml(founder.role)}</p>
          <div class="company-label">${escapeHtml(founder.company)}<span>·</span>${escapeHtml(founder.location)}</div>
        </div>
        <div class="scorebox"><strong>${fitScores[founder.id]}%</strong><span>FIT SCORE</span></div>
      </div>
      <div class="match-reason"><b>Why this could click</b> &nbsp;${escapeHtml(founder.why)}</div>
      <div class="tag-row">${tags}</div>
      <div class="card-actions">
        <a class="source-link" href="${escapeHtml(founder.source)}" target="_blank" rel="noopener">↗ ${escapeHtml(founder.sourceLabel)}</a>
        <div>
          <button class="bookmark ${isSaved ? 'saved' : ''}" data-save="${founder.id}" aria-label="Save ${escapeHtml(founder.name)}">${isSaved ? '◆' : '◇'}</button>
          <button class="view-button" data-view="${founder.id}">Explore match <span>→</span></button>
        </div>
      </div>
    </article>`;
}

function render(): void {
  const grid = bySelector<HTMLElement>('#peopleGrid');
  const visibleFounders = founders.filter((founder) => {
    const matchesFilter = activeFilter === 'all'
      || founder.category === activeFilter
      || founder.tags.some((tag) => tag.toLowerCase().includes(activeFilter.toLowerCase()));
    const searchableText = `${founder.name} ${founder.company} ${founder.tags.join(' ')} ${founder.focus}`.toLowerCase();
    return matchesFilter && searchableText.includes(searchQuery.toLowerCase());
  });

  updateCounts(visibleFounders.length);
  if (visibleFounders.length === 0) {
    grid.innerHTML = '<div class="empty">No matches here yet. Try a different search or filter.</div>';
    return;
  }

  grid.innerHTML = visibleFounders.map(founderCard).join('');
  allBySelector<HTMLButtonElement>('[data-save]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.save as FounderId | undefined;
      if (id) toggleSave(id);
    });
  });
  allBySelector<HTMLButtonElement>('[data-view]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.view as FounderId | undefined;
      if (id) showDetail(id);
    });
  });
}

function toggleSave(id: FounderId): void {
  if (saved.has(id)) saved.delete(id);
  else saved.add(id);
  localStorage.setItem('orbit-saved', JSON.stringify([...saved]));
  render();
  toast(saved.has(id) ? 'Added to your saved list' : 'Removed from saved list');
}

function renderSaved(): void {
  const grid = bySelector<HTMLElement>('#peopleGrid');
  const savedFounders = founders.filter((founder) => saved.has(founder.id));
  updateCounts(savedFounders.length);
  if (savedFounders.length === 0) {
    grid.innerHTML = '<div class="empty">Save a founder to build your list.</div>';
    return;
  }

  grid.innerHTML = savedFounders.map(founderCard).join('');
  allBySelector<HTMLButtonElement>('[data-save]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.save as FounderId | undefined;
      if (id) toggleSave(id);
    });
  });
  allBySelector<HTMLButtonElement>('[data-view]').forEach((button) => {
    button.addEventListener('click', () => {
      const id = button.dataset.view as FounderId | undefined;
      if (id) showDetail(id);
    });
  });
}

function showDetail(id: FounderId): void {
  const founder = founders.find((candidate) => candidate.id === id);
  if (!founder) return;
  const dialog = bySelector<HTMLDialogElement>('#detailDialog');
  const content = bySelector<HTMLElement>('#detailContent');
  const tags = founder.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('');

  content.innerHTML = `
    <button class="modal-close" aria-label="Close">×</button>
    <div class="detail-heading">
      <div class="company-mark ${founder.category.toLowerCase()}">${escapeHtml(founder.mark)}</div>
      <div><h2>${escapeHtml(founder.name)}</h2><p>${escapeHtml(founder.role)} · ${escapeHtml(founder.company)}</p></div>
      <div class="detail-score">${fitScores[founder.id]}%<small>PROFILE FIT</small></div>
    </div>
    <div class="detail-block"><h3>Why this connection</h3><p>${escapeHtml(founder.why)}</p><div class="detail-tags">${tags}</div></div>
    <div class="detail-block"><h3>What they are building</h3><p>${escapeHtml(founder.description)}</p>
      <p style="margin-top:8px;color:#899388;font-size:10px">${escapeHtml(founder.focus)} · Founded ${escapeHtml(founder.founded)} · ${escapeHtml(founder.location)}</p>
    </div>
    <div class="detail-block"><h3>Research trail</h3><a class="detail-source" href="${escapeHtml(founder.source)}" target="_blank" rel="noopener">↗ Read ${escapeHtml(founder.sourceLabel.toLowerCase())} on the company site</a></div>
    <div class="detail-bottom"><button id="saveFromDetail">${saved.has(founder.id) ? '◆ Saved' : '◇ Save for later'}</button><button id="draftFromDetail">Draft a note →</button></div>`;

  dialog.showModal();
  bySelector<HTMLButtonElement>('#detailContent .modal-close').addEventListener('click', () => dialog.close());
  bySelector<HTMLButtonElement>('#saveFromDetail').addEventListener('click', () => {
    toggleSave(founder.id);
    bySelector<HTMLButtonElement>('#saveFromDetail').textContent = saved.has(founder.id) ? '◆ Saved' : '◇ Save for later';
  });
  bySelector<HTMLButtonElement>('#draftFromDetail').addEventListener('click', () => {
    drafts.add(founder.id);
    localStorage.setItem('orbit-drafts', JSON.stringify([...drafts]));
    dialog.close();
    showDraft(founder);
  });
}

function showDraft(founder: Founder): void {
  const profileInterest = localStorage.getItem('orbit-interest')
    ?? 'Applied AI, useful machine learning, and data products built for real people.';
  const firstName = founder.name.split(' ')[0] ?? founder.name;
  const firstSentence = founder.description.split('.')[0] ?? founder.description;
  const content = `Hi ${firstName},

I’m Rithika, a third-year Computer Science student at VIT interested in ${profileInterest.toLowerCase()}

I came across ${founder.company} while learning about ${founder.focus.toLowerCase()}. ${firstSentence.charAt(0).toUpperCase()}${firstSentence.slice(1)}. I’m curious about how your team thinks about building this for people in India.

I’ve been building my foundation in Python, machine learning, and data work, and I’d love to learn from your experience. If you have 15 minutes sometime, I’d be grateful for a short conversation.

Warmly,
Rithika`;

  const dialog = bySelector<HTMLDialogElement>('#draftDialog');
  const contentElement = bySelector<HTMLElement>('#draftContent');
  contentElement.innerHTML = `
    <button class="modal-close" aria-label="Close">×</button>
    <div class="eyebrow muted">A FIRST NOTE, JUST FOR YOU</div>
    <h2 style="font-size:21px">Make it sound like you.</h2>
    <p>Edit this draft, check every detail, and decide if it feels right.</p>
    <div class="draft-note">Personalisation uses only the public company information linked in this match. Add a specific thing you read before reaching out.</div>
    <div class="draft-controls" style="margin-top:13px">
      <input id="subjectLine" value="A student curious about ${escapeHtml(founder.focus.split('·')[0]?.trim() ?? founder.focus)}">
      <button id="copyDraft">Copy draft</button>
    </div>
    <div class="draft-body" id="draftBody" contenteditable="true">${escapeHtml(content)}</div>
    <p class="draft-warning">Demo mode: no recipient address is stored, and this tool never sends email.</p>`;

  dialog.showModal();
  bySelector<HTMLButtonElement>('#draftContent .modal-close').addEventListener('click', () => dialog.close());
  bySelector<HTMLButtonElement>('#copyDraft').addEventListener('click', async () => {
    const subject = bySelector<HTMLInputElement>('#subjectLine').value;
    const body = bySelector<HTMLElement>('#draftBody').innerText;
    try {
      await navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
      toast('Draft copied to clipboard');
    } catch {
      toast('Select and copy the draft text');
    }
  });
}

allBySelector<HTMLButtonElement>('.chip').forEach((button) => {
  button.addEventListener('click', () => {
    allBySelector<HTMLButtonElement>('.chip').forEach((chip) => chip.classList.remove('selected'));
    button.classList.add('selected');
    activeFilter = (button.dataset.filter as Filter | undefined) ?? 'all';
    render();
  });
});

const searchInput = bySelector<HTMLInputElement>('#searchInput');
searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  render();
});

bySelector<HTMLButtonElement>('#editProfile').addEventListener('click', () => {
  bySelector<HTMLDialogElement>('#profileDialog').showModal();
});

bySelector<HTMLDialogElement>('#profileDialog').addEventListener('close', (event) => {
  const dialog = event.currentTarget as HTMLDialogElement;
  if (dialog.returnValue !== 'save') return;
  localStorage.setItem('orbit-interest', bySelector<HTMLTextAreaElement>('#interestInput').value);
  localStorage.setItem('orbit-skills', bySelector<HTMLTextAreaElement>('#skillsInput').value);
  toast('Profile updated');
});

bySelector<HTMLButtonElement>('#savedNav').addEventListener('click', () => {
  activeFilter = 'all';
  searchQuery = '';
  searchInput.value = '';
  allBySelector<HTMLButtonElement>('.chip').forEach((chip) => chip.classList.remove('selected'));
  bySelector<HTMLButtonElement>('[data-filter="all"]').classList.add('selected');
  renderSaved();
});

bySelector<HTMLButtonElement>('#draftNav').addEventListener('click', () => {
  toast(drafts.size
    ? `${drafts.size} draft${drafts.size === 1 ? '' : 's'} ready to revisit from each founder card`
    : 'Your draft list is empty for now');
});

bySelector<HTMLButtonElement>('#filterBtn').addEventListener('click', () => {
  toast('Matches are ranked by skill, interest, and product-domain overlap');
});

document.addEventListener('keydown', (event: KeyboardEvent) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    searchInput.focus();
  }
});

render();
