'use client';
import { useState, useCallback } from 'react';
import Link from 'next/link';

const AUDIT_SECTIONS = [
  { id: 'technical', label: 'Technical SEO', icon: '\u2699\ufe0f', items: [
    { id: 'ssl', text: 'SSL certificate active (HTTPS)', critical: true, auto: true },
    { id: 'mobile', text: 'Mobile-friendly / responsive design', critical: true, auto: true },
    { id: 'speed', text: 'Core Web Vitals passing (LCP < 2.5s, CLS < 0.1, INP < 200ms)', critical: true, auto: true },
    { id: 'sitemap', text: 'XML sitemap submitted to Search Console', critical: true, auto: true },
    { id: 'robots', text: 'Robots.txt properly configured', critical: true, auto: true },
    { id: 'canonical', text: 'Canonical tags set correctly on all pages', critical: false, auto: true },
    { id: 'structured_data', text: 'Schema markup valid (no errors in Rich Results Test)', critical: false, auto: true },
    { id: 'hreflang', text: 'Hreflang tags correct (if multilingual)', critical: false, auto: true },
    { id: 'crawl_errors', text: 'No critical crawl errors (4xx, 5xx)', critical: false, auto: false },
    { id: 'redirects', text: 'No redirect chains (max 1 hop)', critical: false, auto: false },
  ]},
  { id: 'onpage', label: 'On-Page SEO', icon: '\ud83d\udcc4', items: [
    { id: 'title_tags', text: 'Unique title tags on every page (<60 chars, keyword-first)', critical: true, auto: true },
    { id: 'meta_desc', text: 'Unique meta descriptions (<155 chars, includes CTA)', critical: true, auto: true },
    { id: 'h1', text: 'Single H1 per page containing primary keyword', critical: true, auto: true },
    { id: 'h2_h3', text: 'H2/H3 structure uses secondary keywords naturally', critical: false, auto: true },
    { id: 'alt_text', text: 'Image alt text is descriptive and keyword-relevant', critical: false, auto: true },
    { id: 'internal_links', text: '3+ relevant internal links per page', critical: false, auto: true },
    { id: 'thin_content', text: 'No thin/duplicate content pages', critical: true, auto: true },
    { id: 'url_structure', text: 'Clean URL slugs (short, hyphenated, keyword-focused)', critical: false, auto: false },
    { id: 'keyword_cannibalization', text: 'No keyword cannibalization across pages', critical: false, auto: false },
    { id: 'cta', text: 'Clear CTA on every service/landing page', critical: false, auto: false },
  ]},
  { id: 'local', label: 'Local SEO', icon: '\ud83d\udccd', items: [
    { id: 'local_schema', text: 'LocalBusiness schema on homepage', critical: true, auto: true },
    { id: 'gbp', text: 'Google Business Profile claimed and fully optimized', critical: true, auto: false },
    { id: 'nap', text: 'NAP consistency across all citations', critical: true, auto: false },
    { id: 'categories', text: 'GBP primary + secondary categories set correctly', critical: false, auto: false },
    { id: 'reviews', text: 'Review generation strategy active', critical: false, auto: false },
    { id: 'local_keywords', text: 'Location-modified keywords in title tags and content', critical: false, auto: false },
    { id: 'service_areas', text: 'Service area pages for surrounding cities/neighborhoods', critical: false, auto: false },
    { id: 'gbp_posts', text: 'Regular GBP posts (weekly minimum)', critical: false, auto: false },
  ]},
  { id: 'content', label: 'Content Strategy', icon: '\u270d\ufe0f', items: [
    { id: 'pillar_pages', text: 'Pillar pages exist for core service categories', critical: true, auto: false },
    { id: 'blog_active', text: 'Blog actively publishing (minimum 2x/month)', critical: false, auto: false },
    { id: 'eeat', text: 'E-E-A-T signals present (author bios, credentials, citations)', critical: true, auto: false },
    { id: 'faq_pages', text: 'FAQ sections with schema on key service pages', critical: false, auto: false },
    { id: 'competitor_gaps', text: 'Content gaps vs top 3 competitors identified', critical: false, auto: false },
    { id: 'content_freshness', text: 'Key pages updated within last 6 months', critical: false, auto: false },
    { id: 'topic_clusters', text: 'Topic cluster architecture mapped', critical: false, auto: false },
  ]},
  { id: 'offpage', label: 'Off-Page & Authority', icon: '\ud83d\udd17', items: [
    { id: 'backlink_profile', text: 'Backlink profile analyzed (toxic links disavowed)', critical: false, auto: false },
    { id: 'directory_listings', text: 'Listed in key dental directories (Healthgrades, Zocdoc, etc.)', critical: false, auto: false },
    { id: 'local_backlinks', text: 'Local backlinks from community organizations/events', critical: false, auto: false },
    { id: 'social_profiles', text: 'Social profiles linked and active', critical: false, auto: false },
  ]},
];

const autoCheckableIds = AUDIT_SECTIONS.flatMap(s => s.items.filter(i => i.auto).map(i => i.id));

function ScoreRing({ score, size = 130 }) {
  const r = (size - 12) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (score / 100) * circ;
  const color = score >= 80 ? 'var(--accent-emerald)' : score >= 50 ? 'var(--accent-amber)' : 'var(--accent-red)';
  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '0 auto 12px' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--border)" strokeWidth="6" />
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="6"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease, stroke 0.3s' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 38, fontWeight: 700, color, fontFamily: 'var(--font-mono)' }}>{score}</span>
      </div>
    </div>
  );
}

function ScoreBar({ score, label }) {
  const color = score >= 80 ? 'var(--accent-emerald)' : score >= 50 ? 'var(--accent-amber)' : 'var(--accent-red)';
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4 }}>
        <span>{label}</span><span style={{ color, fontFamily: 'var(--font-mono)' }}>{score}%</span>
      </div>
      <div style={{ height: 6, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${score}%`, background: color, borderRadius: 3, transition: 'width 0.5s ease' }} />
      </div>
    </div>
  );
}

function PulseLoader() {
  return (
    <div style={{ display: 'inline-flex', gap: 4, alignItems: 'center' }}>
      {[0, 1, 2].map(i => (
        <div key={i} style={{
          width: 6, height: 6, borderRadius: '50%', background: 'white',
          animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
        }} />
      ))}
      <style>{`@keyframes pulse { 0%, 80%, 100% { opacity: 0.3; transform: scale(0.8); } 40% { opacity: 1; transform: scale(1.2); } }`}</style>
    </div>
  );
}

function ChecklistItem({ item, checked, onToggle, note, hasAutoNote }) {
  return (
    <div style={{
      padding: '10px 8px', borderBottom: '1px solid rgba(255,255,255,0.04)',
      display: 'flex', alignItems: 'flex-start', gap: 12, borderRadius: 6,
      background: hasAutoNote && checked ? 'rgba(16,185,129,0.03)' : hasAutoNote && !checked ? 'rgba(239,68,68,0.03)' : 'transparent',
    }}>
      <input type="checkbox" checked={checked} onChange={onToggle} style={{ marginTop: 2 }} />
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: checked ? 'var(--text-muted)' : 'var(--text-primary)', textDecoration: checked ? 'line-through' : 'none', lineHeight: 1.4 }}>{item.text}</span>
          {item.critical && !checked && <span style={{ fontSize: 9, fontWeight: 700, color: 'var(--accent-red)', background: 'rgba(239,68,68,0.12)', padding: '2px 7px', borderRadius: 4, whiteSpace: 'nowrap' }}>CRITICAL</span>}
        </div>
        {hasAutoNote && (
          <div style={{ marginTop: 4, padding: '5px 10px', background: 'rgba(255,255,255,0.03)', borderRadius: 6, border: '1px solid rgba(255,255,255,0.05)', fontSize: 12, color: checked ? 'var(--accent-emerald)' : 'var(--accent-amber)', lineHeight: 1.5, fontFamily: 'var(--font-mono)' }}>
            {note}
          </div>
        )}
      </div>
    </div>
  );
}

export default function AuditPage() {
  const [clientUrl, setClientUrl] = useState('');
  const [checked, setChecked] = useState({});
  const [notes, setNotes] = useState({});
  const [keywords, setKeywords] = useState('');
  const [competitors, setCompetitors] = useState('');
  const [copied, setCopied] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [scanComplete, setScanComplete] = useState(false);
  const [scanError, setScanError] = useState('');
  const [expandedSections, setExpandedSections] = useState(
    AUDIT_SECTIONS.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
  );

  const toggle = (id) => setChecked(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleSection = (id) => setExpandedSections(prev => ({ ...prev, [id]: !prev[id] }));

  const runScan = useCallback(async () => {
    if (!clientUrl.trim()) { setScanError('Enter a URL first'); return; }
    setScanning(true);
    setScanComplete(false);
    setScanError('');

    try {
      const res = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: clientUrl }),
      });
      if (!res.ok) throw new Error('Scan failed (' + res.status + ')');
      const data = await res.json();
      if (data.error) throw new Error(data.error);

      const newChecked = { ...checked };
      const newNotes = { ...notes };

      Object.entries(data.results).forEach(([key, value]) => {
        if (autoCheckableIds.includes(key)) newChecked[key] = value;
      });
      Object.entries(data.details).forEach(([key, detail]) => {
        if (detail && typeof detail === 'string') newNotes[key] = '\ud83e\udd16 ' + detail;
      });

      setChecked(newChecked);
      setNotes(newNotes);
      setScanComplete(true);
    } catch (e) {
      setScanError(e.message);
    } finally {
      setScanning(false);
    }
  }, [clientUrl, checked, notes]);

  const sectionScores = AUDIT_SECTIONS.map(section => {
    const total = section.items.length;
    const done = section.items.filter(i => checked[i.id]).length;
    return { ...section, score: total > 0 ? Math.round((done / total) * 100) : 0, done, total };
  });

  const totalItems = AUDIT_SECTIONS.reduce((sum, s) => sum + s.items.length, 0);
  const totalChecked = Object.values(checked).filter(Boolean).length;
  const overallScore = Math.round((totalChecked / totalItems) * 100);
  const criticalMissing = AUDIT_SECTIONS.flatMap(s => s.items.filter(i => i.critical && !checked[i.id]));

  const autoCount = autoCheckableIds.length;
  const manualCount = totalItems - autoCount;

  const generateBriefText = () => {
    let brief = 'SEO AUDIT BRIEF\n' + '='.repeat(50) + '\n';
    brief += 'Website: ' + (clientUrl || 'N/A') + '\n';
    brief += 'Overall Score: ' + overallScore + '%\nScan Date: ' + new Date().toLocaleDateString() + '\n\n';
    brief += 'SECTION SCORES\n' + '-'.repeat(30) + '\n';
    sectionScores.forEach(s => { brief += s.icon + ' ' + s.label + ': ' + s.score + '% (' + s.done + '/' + s.total + ')\n'; });
    if (criticalMissing.length > 0) {
      brief += '\nCRITICAL ITEMS NEEDING ATTENTION\n' + '-'.repeat(30) + '\n';
      criticalMissing.forEach(i => { brief += '\u26a0 ' + i.text + '\n'; if (notes[i.id]) brief += '  ' + notes[i.id] + '\n'; });
    }
    brief += '\nAUTO-DETECTED FINDINGS\n' + '-'.repeat(30) + '\n';
    AUDIT_SECTIONS.forEach(section => {
      const autoItems = section.items.filter(i => i.auto);
      if (autoItems.length === 0) return;
      brief += '\n[' + section.icon + ' ' + section.label + ']\n';
      autoItems.forEach(item => {
        brief += (checked[item.id] ? '\u2705' : '\u274c') + ' ' + item.text + '\n';
        if (notes[item.id]) brief += '   ' + notes[item.id] + '\n';
      });
    });
    brief += '\nMANUAL REVIEW ITEMS\n' + '-'.repeat(30) + '\n';
    AUDIT_SECTIONS.forEach(section => {
      const manualItems = section.items.filter(i => !i.auto);
      if (manualItems.length === 0) return;
      brief += '\n[' + section.icon + ' ' + section.label + ']\n';
      manualItems.forEach(item => {
        brief += (checked[item.id] ? '\u2705' : '\u274c') + ' ' + item.text + '\n';
        if (notes[item.id]) brief += '   ' + notes[item.id] + '\n';
      });
    });
    if (keywords) brief += '\nTARGET KEYWORDS\n' + '-'.repeat(30) + '\n' + keywords + '\n';
    if (competitors) brief += '\nCOMPETITOR URLS\n' + '-'.repeat(30) + '\n' + competitors + '\n';
    brief += '\n' + '='.repeat(50) + '\nGenerated by Concepcion.Work AI SEO Toolkit\n';
    return brief;
  };

  const copyBrief = () => {
    navigator.clipboard.writeText(generateBriefText()).then(() => { setCopied(true); setTimeout(() => setCopied(false), 3000); });
  };

  const resetAudit = () => { setChecked({}); setNotes({}); setScanComplete(false); setScanError(''); };

  const Label = ({ children }) => (
    <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{children}</label>
  );

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: 24 }}>
      {/* Nav */}
      <div style={{ marginBottom: 24 }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          &larr; Back to Toolkit
        </Link>
      </div>

      {/* Header */}
      <div className="fade-in" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #7c3aed, #a78bfa)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>{'\ud83d\udd0d'}</div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>SEO Audit Brief Generator</h1>
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
          Enter a URL and click <strong>Auto-Scan</strong> &mdash; {autoCount} items checked automatically, {manualCount} for manual review
        </p>
      </div>

      {/* Scan Bar */}
      <div className="fade-in fade-in-delay-1" style={{ background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', padding: 20, marginBottom: 24 }}>
        <div style={{ marginBottom: 16 }}>
          <Label>Website URL</Label>
          <input value={clientUrl} onChange={e => setClientUrl(e.target.value)} placeholder="https://example.com"
            style={{ maxWidth: 500 }}
            onKeyDown={e => { if (e.key === 'Enter') runScan(); }} />
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={runScan} disabled={scanning}
            style={{
              padding: '12px 28px', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700,
              cursor: scanning ? 'wait' : 'pointer',
              background: scanning ? 'var(--border)' : 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
              color: 'white', boxShadow: scanning ? 'none' : '0 4px 12px rgba(59,130,246,0.3)',
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
            {scanning ? (<><PulseLoader /> <span>Scanning site...</span></>) : (<><span style={{ fontSize: 16 }}>{'\u26a1'}</span><span>Auto-Scan Site</span></>)}
          </button>
          {scanComplete && <button onClick={resetAudit} style={{ padding: '12px 20px', background: 'transparent', border: '1.5px solid var(--border)', borderRadius: 10, fontSize: 13, fontWeight: 600, cursor: 'pointer', color: 'var(--text-muted)' }}>Reset</button>}
          {scanComplete && (
            <div style={{ padding: '8px 16px', background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 8, fontSize: 13, color: 'var(--accent-emerald)', fontWeight: 600 }}>
              &check; Scan complete &mdash; review results and manually verify remaining items below.
            </div>
          )}
          {scanError && <div style={{ padding: '8px 16px', background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, fontSize: 13, color: 'var(--accent-red)' }}>{scanError}</div>}
        </div>
        {scanning && (
          <div style={{ marginTop: 14, padding: 12, background: 'rgba(59,130,246,0.06)', borderRadius: 8, border: '1px solid rgba(59,130,246,0.15)' }}>
            <p style={{ fontSize: 12, color: 'var(--accent-blue)', margin: 0, lineHeight: 1.5 }}>
              Checking SSL, meta tags, headings, schema, sitemap, robots.txt, images, and running Google PageSpeed Insights. This can take 30&ndash;60 seconds...
            </p>
          </div>
        )}
      </div>

      <div className="fade-in fade-in-delay-2" style={{ display: 'grid', gridTemplateColumns: '5fr 2fr', gap: 24 }}>
        {/* Checklist */}
        <div>
          {AUDIT_SECTIONS.map(section => {
            const s = sectionScores.find(ss => ss.id === section.id);
            const isOpen = expandedSections[section.id];
            const autoItems = section.items.filter(i => i.auto);
            const manualItems = section.items.filter(i => !i.auto);
            return (
              <div key={section.id} style={{ marginBottom: 16, background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
                <button onClick={() => toggleSection(section.id)}
                  style={{ width: '100%', padding: '14px 20px', background: 'rgba(255,255,255,0.02)', borderBottom: isOpen ? '1px solid var(--border)' : 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'var(--text-primary)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 700, fontSize: 15 }}>{section.icon} {section.label}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, fontFamily: 'var(--font-mono)', color: s.score >= 80 ? 'var(--accent-emerald)' : s.score >= 50 ? 'var(--accent-amber)' : 'var(--text-muted)' }}>{s.done}/{s.total}</span>
                    <span style={{ fontSize: 12, transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>{'\u25bc'}</span>
                  </div>
                </button>
                {isOpen && (
                  <div style={{ padding: '0 20px 14px' }}>
                    {/* Auto items */}
                    {autoItems.length > 0 && (
                      <>
                        <div style={{ padding: '12px 0 6px', display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent-blue)', letterSpacing: '0.08em' }}>AUTO-DETECTED</span>
                          <div style={{ flex: 1, height: 1, background: 'rgba(59,130,246,0.15)' }} />
                        </div>
                        {autoItems.map(item => {
                          const hasAutoNote = notes[item.id] && notes[item.id].startsWith('\ud83e\udd16');
                          return <ChecklistItem key={item.id} item={item} checked={!!checked[item.id]} onToggle={() => toggle(item.id)} note={notes[item.id]} hasAutoNote={hasAutoNote} />;
                        })}
                      </>
                    )}
                    {/* Manual items */}
                    {manualItems.length > 0 && (
                      <>
                        <div style={{ padding: '16px 0 6px', display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent-amber)', letterSpacing: '0.08em' }}>MANUAL REVIEW</span>
                          <div style={{ flex: 1, height: 1, background: 'rgba(245,158,11,0.15)' }} />
                        </div>
                        {manualItems.map(item => (
                          <ChecklistItem key={item.id} item={item} checked={!!checked[item.id]} onToggle={() => toggle(item.id)} note={notes[item.id]} hasAutoNote={false} />
                        ))}
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          {/* Keywords & Competitors */}
          <div style={{ background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', padding: 20 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 14 }}>{'\ud83c\udfaf'} Target Keywords &amp; Competitors</h3>
            <div style={{ marginBottom: 14 }}><Label>Target Keywords (one per line)</Label><textarea value={keywords} onChange={e => setKeywords(e.target.value)} rows={4} placeholder={'dentist austin tx\ncosmetic dentistry austin\ndental implants near me'} style={{ resize: 'vertical' }} /></div>
            <div><Label>Competitor URLs (one per line)</Label><textarea value={competitors} onChange={e => setCompetitors(e.target.value)} rows={3} placeholder={'https://competitor1.com\nhttps://competitor2.com'} style={{ resize: 'vertical' }} /></div>
          </div>
        </div>

        {/* Score Dashboard */}
        <div>
          <div style={{ position: 'sticky', top: 24 }}>
            <div style={{ background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', padding: 24, marginBottom: 16, textAlign: 'center' }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 12, textTransform: 'uppercase' }}>Overall SEO Score</div>
              <ScoreRing score={overallScore} />
              <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{totalChecked} of {totalItems} items passing</div>
              {criticalMissing.length > 0 && <div style={{ marginTop: 10, padding: '7px 12px', background: 'rgba(239,68,68,0.08)', borderRadius: 8, border: '1px solid rgba(239,68,68,0.2)', fontSize: 12, color: 'var(--accent-red)', fontWeight: 600 }}>{criticalMissing.length} critical issue{criticalMissing.length !== 1 ? 's' : ''} remaining</div>}
            </div>
            <div style={{ background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', padding: 20, marginBottom: 16 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.12em', marginBottom: 14, textTransform: 'uppercase' }}>Section Breakdown</div>
              {sectionScores.map(s => <ScoreBar key={s.id} score={s.score} label={s.icon + ' ' + s.label} />)}
            </div>
            <button onClick={copyBrief} style={{ width: '100%', padding: '14px 20px', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer', background: copied ? 'var(--accent-emerald)' : 'linear-gradient(135deg, #7c3aed, #6d28d9)', color: 'white', boxShadow: copied ? '0 4px 12px rgba(16,185,129,0.3)' : '0 4px 12px rgba(124,58,237,0.3)' }}>
              {copied ? '\u2713 Brief Copied to Clipboard!' : 'Generate & Copy Audit Brief'}
            </button>
            <div style={{ marginTop: 14, background: 'rgba(245,158,11,0.06)', borderRadius: 10, border: '1px solid rgba(245,158,11,0.15)', padding: 14 }}>
              <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent-amber)', letterSpacing: '0.08em', marginBottom: 6 }}>{'\ud83e\udd16'} AI PROMPT TIP</div>
              <p style={{ fontSize: 12, color: 'var(--accent-amber)', margin: 0, lineHeight: 1.5, opacity: 0.85 }}>Paste the generated brief into Claude and ask: &quot;Based on this SEO audit, create a prioritized 90-day action plan with content briefs for the top 5 opportunities.&quot;</p>
            </div>
            <div style={{ marginTop: 14, background: 'var(--bg-card)', borderRadius: 10, border: '1px solid var(--border)', padding: 14 }}>
              <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-muted)', letterSpacing: '0.08em', marginBottom: 8 }}>LEGEND</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent-blue)', letterSpacing: '0.05em' }}>AUTO-DETECTED</span><span>Checked by scanner</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ fontSize: 10, fontWeight: 700, color: 'var(--accent-amber)', letterSpacing: '0.05em' }}>MANUAL REVIEW</span><span>Verify yourself</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}><span style={{ fontSize: 9, fontWeight: 700, color: 'var(--accent-red)', background: 'rgba(239,68,68,0.12)', padding: '2px 7px', borderRadius: 4 }}>CRITICAL</span><span>Must fix &mdash; high SEO impact</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
