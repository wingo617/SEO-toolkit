'use client';
import { useState } from 'react';
import Link from 'next/link';

/* ── data ── */

const sections = [
  {
    id: 'content-workflow',
    icon: '\u270d\ufe0f',
    title: 'Part 1: AI Content Workflow',
    intro: 'This repeatable workflow applies to every content piece produced for clients. It ensures AI-assisted content passes Google\u2019s E-E-A-T standards and ranks competitively.',
    subsections: [
      {
        title: 'Phase 1: Research & Brief Generation',
        time: '15\u201320 min per page',
        content: `<ol>
<li>Pull seed keywords from Google Search Console, Ahrefs, or SEMrush for the target service/topic.</li>
<li>Feed keywords to Claude with this prompt:<br/><br/>
<div class="prompt-box">Given these keywords: [KEYWORDS]. Analyze the top 10 SERP results for the primary keyword. Provide: (a) content gaps competitors miss, (b) People Also Ask questions, (c) recommended H2/H3 structure, (d) target word count, (e) internal linking opportunities to [CLIENT SITE PAGES].</div></li>
<li>Review the AI brief and cross-reference with actual SERP results.</li>
<li>Document the final brief: primary keyword, secondary keywords, target length, required sections, and E-E-A-T requirements.</li>
</ol>`,
      },
      {
        title: 'Phase 2: AI-Assisted Drafting',
        time: '20\u201340 min per page',
        content: `<ol>
<li>Feed the brief to Claude with this prompt:<br/><br/>
<div class="prompt-box">You are writing a [SERVICE PAGE / BLOG POST] for [PRACTICE NAME], a [SPECIALTY] practice in [CITY, STATE]. Target keyword: [KEYWORD]. Write in a warm, professional tone. Include specific details about the practice\u2019s approach. Structure: [H2/H3 OUTLINE FROM BRIEF]. Do NOT use generic filler. Every paragraph must provide actionable or educational value.</div></li>
<li>Request the draft in sections, not all at once. This gives better quality per section.</li>
<li>For dental/medical content: always instruct AI to include disclaimers and avoid making clinical claims without qualification.</li>
</ol>`,
      },
      {
        title: 'Phase 3: Human Enhancement (E-E-A-T Layer)',
        time: '15\u201330 min',
        content: `<p>This is where your content beats competitors. AI provides the structure; you add the trust signals.</p>
<table class="sop-table">
<thead><tr><th>E-E-A-T Signal</th><th>What to Add</th></tr></thead>
<tbody>
<tr><td><strong>Experience</strong></td><td>Real patient scenarios (anonymized), doctor quotes, before/after context</td></tr>
<tr><td><strong>Expertise</strong></td><td>Doctor credentials, certifications, years of practice, specialized training</td></tr>
<tr><td><strong>Authoritativeness</strong></td><td>Link to published studies, ADA guidelines, practice awards/recognitions</td></tr>
<tr><td><strong>Trustworthiness</strong></td><td>HIPAA compliance notes, patient review excerpts, transparent pricing info</td></tr>
</tbody>
</table>`,
      },
      {
        title: 'Phase 4: SEO Optimization Pass',
        content: `<ol>
<li><strong>Title tag:</strong> Primary keyword + location + brand (under 60 chars)</li>
<li><strong>Meta description:</strong> Benefit-driven, includes keyword, has CTA (under 155 chars)</li>
<li><strong>Header tags:</strong> H1 = primary keyword variant, H2s use secondary keywords naturally</li>
<li><strong>Internal links:</strong> Minimum 3 relevant internal links per page</li>
<li><strong>Image alt text:</strong> Descriptive, includes keyword where natural</li>
<li><strong>Schema markup:</strong> Add relevant structured data (see Part 2)</li>
<li><strong>URL slug:</strong> Short, keyword-focused, hyphenated</li>
</ol>`,
      },
      {
        title: 'Phase 5: Quality Checklist',
        content: `<p>Run this checklist before publishing any AI-assisted content:</p>
<div class="checklist">
<label><input type="checkbox" /> Content reads naturally \u2014 no robotic phrasing or filler sentences</label>
<label><input type="checkbox" /> At least 3 E-E-A-T signals are present (doctor quotes, credentials, real examples)</label>
<label><input type="checkbox" /> No factual errors or unsubstantiated medical/clinical claims</label>
<label><input type="checkbox" /> Passes Originality.ai or similar AI detection at &lt;30% probability</label>
<label><input type="checkbox" /> Keyword placement is natural \u2014 no stuffing</label>
<label><input type="checkbox" /> Internal links point to relevant pages (not just homepage)</label>
<label><input type="checkbox" /> Title tag, meta description, and H1 are unique across the site</label>
<label><input type="checkbox" /> Schema markup is valid (test via Google Rich Results Test)</label>
<label><input type="checkbox" /> CTA is present and contextually relevant</label>
</div>`,
      },
    ],
  },
  {
    id: 'schema-guide',
    icon: '{ }',
    title: 'Part 2: Schema Markup Generation Guide',
    intro: 'Structured data helps Google understand page content and enables rich results. For dental practices, the most impactful schema types are LocalBusiness, FAQPage, Service, and MedicalOrganization.',
    subsections: [
      {
        title: 'Priority Schema Types for Dental Clients',
        content: `<table class="sop-table">
<thead><tr><th>Schema Type</th><th>Use On</th><th>Rich Result</th><th>Priority</th></tr></thead>
<tbody>
<tr><td><strong>LocalBusiness / Dentist</strong></td><td>Homepage, About, Contact</td><td>Knowledge Panel, Maps</td><td>Critical \u2014 Do First</td></tr>
<tr><td><strong>FAQPage</strong></td><td>Service pages, blog posts</td><td>FAQ dropdowns in SERP</td><td>High \u2014 Easy wins</td></tr>
<tr><td><strong>Service</strong></td><td>Each service page</td><td>Service snippets</td><td>Medium</td></tr>
<tr><td><strong>Review / AggregateRating</strong></td><td>Homepage, service pages</td><td>Star ratings in SERP</td><td>High (if reviews exist)</td></tr>
<tr><td><strong>BreadcrumbList</strong></td><td>All pages</td><td>Breadcrumb trail in SERP</td><td>Medium</td></tr>
</tbody>
</table>`,
      },
      {
        title: 'AI Prompt for Schema Generation',
        content: `<p>Use this prompt with Claude to generate schema for any client page:</p>
<div class="prompt-box">Generate JSON-LD structured data for a [PAGE TYPE] on a dental practice website. Practice name: [NAME]. Address: [FULL ADDRESS]. Phone: [PHONE]. Services on this page: [LIST]. Include @context, @type, and all recommended properties. Use Schema.org vocabulary. Output valid JSON-LD wrapped in a &lt;script&gt; tag ready to paste into the page &lt;head&gt;.</div>
<p style="margin-top:12px"><strong>Or use the <a href="/schema" style="color:var(--accent-blue)">Schema Markup Generator</a> tool</strong> in this toolkit to generate schema without writing any prompts.</p>`,
      },
      {
        title: 'Validation Workflow',
        content: `<ol>
<li>Generate schema using the prompt above or the Schema Generator tool</li>
<li>Paste into <strong>Google Rich Results Test</strong> (search.google.com/test/rich-results)</li>
<li>Fix any errors or warnings flagged</li>
<li>Add to page via Rank Math\u2019s Custom Schema field, or directly in the theme\u2019s &lt;head&gt; section</li>
<li>Verify in Google Search Console after indexing</li>
</ol>`,
      },
    ],
  },
  {
    id: 'audit-process',
    icon: '\ud83d\udd0d',
    title: 'Part 3: AI-Powered SEO Audit Process',
    intro: 'This process turns a manual 4\u20136 hour audit into a 1\u20132 hour workflow by using AI to analyze data and generate recommendations.',
    subsections: [
      {
        title: 'Step 1: Data Collection',
        time: '15 min',
        content: `<ul>
<li>Export Google Search Console data (Queries, Pages, Performance \u2014 last 3 months)</li>
<li>Run the <a href="/audit" style="color:var(--accent-blue)">Auto-Scan Audit</a> tool on the client\u2019s URL</li>
<li>Run a crawl with Screaming Frog or Sitebulb (export CSV)</li>
<li>Pull competitor keyword data from Ahrefs/SEMrush</li>
<li>Screenshot current Core Web Vitals from PageSpeed Insights</li>
</ul>`,
      },
      {
        title: 'Step 2: AI Analysis',
        time: '20 min',
        content: `<p>Feed collected data to Claude with this prompt:</p>
<div class="prompt-box">Analyze this SEO data for [CLIENT SITE]. Here is: (1) Search Console query/page performance [PASTE CSV], (2) Crawl data showing technical issues [PASTE CSV], (3) Top 5 competitor keywords we\u2019re missing. Provide: (a) Top 10 quick-win keywords (high impressions, low CTR or position 5\u201320), (b) Technical issues ranked by SEO impact, (c) Content gaps vs competitors, (d) Internal linking opportunities, (e) Recommended action items in priority order.</div>`,
      },
      {
        title: 'Step 3: Brief Generation',
        time: '15 min',
        content: `<p>From the AI analysis, generate content briefs for the top 5 opportunity pages:</p>
<ul>
<li>Each brief includes: target keyword, current position, competitor benchmarks, recommended word count, H2/H3 structure, and E-E-A-T requirements</li>
<li>Prioritize pages that are already ranking positions 5\u201320 (striking distance)</li>
<li>For new content opportunities, create briefs using the Phase 1 workflow from Part 1</li>
</ul>`,
      },
      {
        title: 'Step 4: Client Deliverable',
        time: '20 min',
        content: `<p>Compile findings into a client-ready report. Use the forward-looking optimization framing:</p>
<ul>
<li>Lead with positive wins and momentum</li>
<li>Frame next actions as \u201Camplification\u201D and \u201Cexpansion\u201D opportunities</li>
<li>Include 3-month action roadmap with priorities</li>
<li>Attach content briefs as appendix</li>
</ul>`,
      },
    ],
  },
  {
    id: 'prompt-library',
    icon: '\ud83d\udcdd',
    title: 'Appendix: AI Prompt Library',
    intro: 'Copy-paste prompts for common SEO tasks. Customize the bracketed fields for each client.',
    subsections: [
      {
        title: 'Service Page Content',
        content: `<div class="prompt-box">Write a 1,200-word service page for [SERVICE] at [PRACTICE NAME] in [CITY, STATE]. Target keyword: [KEYWORD]. Include: what the service involves, who it\u2019s for, the practice\u2019s approach, expected outcomes, and a FAQ section with 5 questions. Tone: warm, professional, reassuring. Avoid generic filler.</div>`,
      },
      {
        title: 'Blog Post / Educational Content',
        content: `<div class="prompt-box">Write a 1,500-word blog post titled [TITLE] for [PRACTICE NAME]\u2019s website. Target keyword: [KEYWORD]. The audience is patients researching [TOPIC]. Include practical advice, link opportunities to [RELATED SERVICE PAGES], and end with a soft CTA to schedule a consultation. Use H2 and H3 headers for scannability.</div>`,
      },
      {
        title: 'Meta Description Generator',
        content: `<div class="prompt-box">Write 3 meta description options (under 155 characters each) for a page about [TOPIC] at [PRACTICE NAME] in [CITY]. Each should include the keyword [KEYWORD], a patient benefit, and a call to action.</div>`,
      },
      {
        title: 'Title Tag Optimizer',
        content: `<div class="prompt-box">Suggest 5 SEO title tag options (under 60 characters) for a [PAGE TYPE] targeting [KEYWORD] at [PRACTICE NAME] in [CITY]. Balance keyword placement with click-appeal.</div>`,
      },
      {
        title: 'Internal Linking Audit',
        content: `<div class="prompt-box">Here are the pages on [CLIENT SITE]: [LIST OF URLS WITH TITLES]. Suggest internal linking opportunities: which pages should link to which, with recommended anchor text. Prioritize links that pass topical relevance and support pillar/cluster architecture.</div>`,
      },
      {
        title: 'FAQ Schema Content',
        content: `<div class="prompt-box">Generate 8 FAQ questions and answers about [SERVICE/TOPIC] for a dental practice in [CITY]. Questions should match real People Also Ask queries. Answers should be 2\u20133 sentences, factual, and include natural keyword usage. Format as JSON-LD FAQPage schema.</div>`,
      },
      {
        title: 'Competitor Gap Analysis',
        content: `<div class="prompt-box">Compare these keyword lists. Ours: [OUR KEYWORDS]. Competitor: [THEIR KEYWORDS]. Identify: (a) keywords they rank for that we don\u2019t, (b) keywords where we\u2019re within striking distance (pos 5\u201320), (c) content topics they cover that we\u2019re missing. Recommend 5 new pages to create.</div>`,
      },
    ],
  },
];

/* ── components ── */

function SubsectionItem({ sub, isOpen, onClick }) {
  const copyPrompt = (e) => {
    e.stopPropagation();
    const div = document.createElement('div');
    div.innerHTML = sub.content;
    const promptBox = div.querySelector('.prompt-box');
    if (promptBox) {
      navigator.clipboard.writeText(promptBox.textContent);
      const btn = e.currentTarget;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.textContent = 'Copy prompt'; }, 1500);
    }
  };

  const hasPrompt = sub.content.includes('prompt-box');

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      <button onClick={onClick} style={{
        width: '100%', padding: '14px 20px', border: 'none', cursor: 'pointer',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'transparent', color: 'var(--text-primary)', textAlign: 'left', gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <span style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.5 }}>{sub.title}</span>
          {sub.time && <span style={{ fontSize: 11, color: 'var(--accent-blue)', background: 'rgba(59,130,246,0.1)', padding: '2px 8px', borderRadius: 4, fontWeight: 600, whiteSpace: 'nowrap' }}>{sub.time}</span>}
        </div>
        <span style={{
          fontSize: 18, color: 'var(--text-muted)', flexShrink: 0,
          transition: 'transform 0.25s',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
        }}>+</span>
      </button>
      {isOpen && (
        <div style={{ padding: '0 20px 18px', animation: 'fadeInUp 0.2s ease-out' }}>
          {hasPrompt && (
            <div style={{ marginBottom: 10, display: 'flex', justifyContent: 'flex-end' }}>
              <button onClick={copyPrompt} style={{
                padding: '4px 12px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)',
                borderRadius: 6, fontSize: 11, fontWeight: 600, color: 'var(--accent-blue)', cursor: 'pointer',
              }}>Copy prompt</button>
            </div>
          )}
          <div
            className="sop-content"
            style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}
            dangerouslySetInnerHTML={{ __html: sub.content }}
          />
        </div>
      )}
    </div>
  );
}

export default function SOPPage() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (id) => setOpenItems(prev => ({ ...prev, [id]: !prev[id] }));

  const expandAll = () => {
    const all = {};
    sections.forEach(s => s.subsections.forEach((_, i) => { all[s.id + '-' + i] = true; }));
    setOpenItems(all);
  };
  const collapseAll = () => setOpenItems({});

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: 860, margin: '0 auto', padding: 24 }}>
      {/* Scoped styles */}
      <style>{`
        .sop-content ol, .sop-content ul { padding-left: 20px; margin: 8px 0; }
        .sop-content li { margin-bottom: 8px; }
        .sop-content p { margin: 8px 0; }
        .sop-content a { color: var(--accent-blue); text-decoration: underline; }
        .prompt-box {
          background: #030712; color: #a5b4fc; padding: 16px 18px; border-radius: 10px;
          font-family: var(--font-mono); font-size: 13px; line-height: 1.7;
          border: 1px solid var(--border); margin: 8px 0; white-space: pre-wrap; word-break: break-word;
          cursor: text; user-select: all;
        }
        .sop-table {
          width: 100%; border-collapse: collapse; margin: 8px 0; font-size: 13px;
        }
        .sop-table th {
          background: rgba(59,130,246,0.12); color: var(--accent-blue); font-weight: 700;
          padding: 10px 12px; text-align: left; border-bottom: 2px solid var(--border);
        }
        .sop-table td {
          padding: 10px 12px; border-bottom: 1px solid var(--border); color: var(--text-secondary);
        }
        .sop-table tr:nth-child(even) td {
          background: rgba(255,255,255,0.02);
        }
        .checklist {
          display: flex; flex-direction: column; gap: 10px; margin: 8px 0;
        }
        .checklist label {
          display: flex; align-items: flex-start; gap: 10px; font-size: 13px;
          color: var(--text-secondary); cursor: pointer; line-height: 1.5;
        }
        .checklist input[type="checkbox"] {
          margin-top: 2px; width: 16px; height: 16px; accent-color: var(--accent-blue); flex-shrink: 0;
        }
      `}</style>

      {/* Nav */}
      <div style={{ marginBottom: 24 }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          &larr; Back to Toolkit
        </Link>
      </div>

      {/* Header */}
      <div className="fade-in" style={{ marginBottom: 36 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #dc2626, #f97316)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, color: 'white', fontWeight: 700 }}>SOP</div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>AI-Powered SEO System</h1>
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Standard operating procedures for content workflow, schema generation, SEO audits, and a copy-paste prompt library.
        </p>
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button onClick={expandAll} style={{ padding: '6px 14px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 6, fontSize: 12, fontWeight: 600, color: 'var(--accent-blue)', cursor: 'pointer' }}>Expand all</button>
          <button onClick={collapseAll} style={{ padding: '6px 14px', background: 'transparent', border: '1px solid var(--border)', borderRadius: 6, fontSize: 12, fontWeight: 600, color: 'var(--text-muted)', cursor: 'pointer' }}>Collapse all</button>
        </div>
      </div>

      {/* Quick Links */}
      <div className="fade-in fade-in-delay-1" style={{
        background: 'var(--bg-card)', borderRadius: 12, border: '1px solid var(--border)',
        padding: 16, marginBottom: 28, display: 'flex', gap: 8, flexWrap: 'wrap',
      }}>
        <span style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 600, marginRight: 4, alignSelf: 'center' }}>Jump to:</span>
        {sections.map(s => (
          <a key={s.id} href={'#' + s.id}
            style={{
              padding: '5px 12px', borderRadius: 6, fontSize: 12, fontWeight: 600,
              background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)',
              color: 'var(--text-secondary)', textDecoration: 'none', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'; e.currentTarget.style.color = 'var(--accent-blue)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >
            {s.icon} {s.title}
          </a>
        ))}
      </div>

      {/* Sections */}
      {sections.map((section, si) => (
        <div key={section.id} id={section.id}
          className={`fade-in fade-in-delay-${Math.min(si + 1, 3)}`}
          style={{ marginBottom: 24, background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
              <span style={{ fontSize: 20 }}>{section.icon}</span>
              <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>{section.title}</h2>
              <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto' }}>{section.subsections.length} sections</span>
            </div>
            {section.intro && <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '6px 0 0 30px', lineHeight: 1.5 }}>{section.intro}</p>}
          </div>
          {section.subsections.map((sub, i) => (
            <SubsectionItem
              key={i}
              sub={sub}
              isOpen={!!openItems[section.id + '-' + i]}
              onClick={() => toggleItem(section.id + '-' + i)}
            />
          ))}
        </div>
      ))}

      {/* Footer */}
      <div style={{ marginTop: 36, textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
        Concepcion.Work &mdash; Confidential, Internal Use Only
      </div>
    </div>
  );
}
