'use client';
import { useState } from 'react';
import Link from 'next/link';

const sections = [
  {
    id: 'getting-started',
    icon: '\ud83d\ude80',
    title: 'Getting Started',
    questions: [
      {
        q: 'What is this toolkit?',
        a: 'This is a set of two SEO tools built for dental and orthodontic marketing. The <strong>Schema Markup Generator</strong> creates structured data code you can paste into any website to help Google understand your pages. The <strong>SEO Audit Brief Generator</strong> scans a website and tells you what\'s working and what needs to be fixed for better Google rankings.',
      },
      {
        q: 'Do I need any technical skills to use this?',
        a: 'No. Both tools are point-and-click. You fill in fields, click buttons, and copy the output. If you can fill out a form and paste text, you can use these tools. This guide walks you through every step.',
      },
      {
        q: 'Is this free to use?',
        a: 'Yes. The tools run in your browser. The SEO Audit scanner uses Google\'s free PageSpeed API to check site speed, so there\'s no cost involved.',
      },
    ],
  },
  {
    id: 'schema-tool',
    icon: '{ }',
    title: 'Schema Markup Generator',
    questions: [
      {
        q: 'What is schema markup and why do I need it?',
        a: 'Schema markup is a special code you add to a website that helps Google understand what the page is about. For a dental practice, it tells Google the practice name, address, phone number, services, reviews, and more. This can lead to <strong>rich results</strong> in Google \u2014 like star ratings, FAQ dropdowns, and enhanced business info appearing directly in search results. More visibility = more clicks = more patients.',
      },
      {
        q: 'How do I use the Schema Generator? (Step by step)',
        a: '<strong>Step 1:</strong> Go to the Schema Markup Generator page.<br/><br/><strong>Step 2:</strong> Pick a schema type at the top. For most dental practices, start with <strong>"Dentist / Dental Practice"</strong>.<br/><br/><strong>Step 3:</strong> Fill in the fields \u2014 practice name, address, phone, website URL. The more you fill in, the better the schema will be.<br/><br/><strong>Step 4:</strong> Click the service buttons (like "Dental Implants", "Invisalign") to add services the practice offers.<br/><br/><strong>Step 5:</strong> Add office hours by clicking "+ Add Hours".<br/><br/><strong>Step 6:</strong> The code on the right side updates automatically as you type. When you\'re done, click <strong>"Copy to Clipboard"</strong>.<br/><br/><strong>Step 7:</strong> Paste the code into your website. See the next question for where exactly.',
      },
      {
        q: 'Where do I paste the schema code on my WordPress site?',
        a: 'You have three options:<br/><br/><strong>Option A \u2014 Rank Math (easiest):</strong> Install the Rank Math SEO plugin. Edit the page \u2192 Rank Math tab \u2192 Schema \u2192 Custom Schema \u2192 paste the JSON-LD code there.<br/><br/><strong>Option B \u2014 Theme header:</strong> Go to Appearance \u2192 Theme Editor \u2192 header.php \u2192 paste the code just before the closing <code>&lt;/head&gt;</code> tag.<br/><br/><strong>Option C \u2014 Code snippet plugin:</strong> Install "WPCode" plugin \u2192 Add Snippet \u2192 paste the code \u2192 set it to run in the Header \u2192 choose which pages it shows on.',
      },
      {
        q: 'How do I know if my schema code is correct?',
        a: 'After pasting the code on your site, go to <strong>search.google.com/test/rich-results</strong> and enter your page URL. Google will tell you if the schema is valid, has warnings, or has errors. Green = good. Fix any red errors.',
      },
      {
        q: 'Which schema type should I use for each page?',
        a: '<strong>Homepage:</strong> Dentist / Dental Practice (LocalBusiness)<br/><strong>Service pages</strong> (like /dental-implants): Service schema<br/><strong>Any page with Q&A content:</strong> FAQ Page schema<br/><strong>All pages:</strong> Breadcrumb List schema<br/><br/>Start with the homepage LocalBusiness schema \u2014 that\'s the most impactful one for local SEO.',
      },
      {
        q: 'What are the service buttons for?',
        a: 'When you click service buttons like "Dental Implants" or "Cosmetic Dentistry", they get added to the schema code under "makesOffer". This tells Google exactly what services the practice provides, which can help the practice show up in searches like "dental implants near me".',
      },
    ],
  },
  {
    id: 'audit-tool',
    icon: '\ud83d\udd0d',
    title: 'SEO Audit Brief Generator',
    questions: [
      {
        q: 'What does the audit tool do?',
        a: 'It checks a website for 39 SEO factors across 5 categories: Technical SEO, On-Page SEO, Local SEO, Content Strategy, and Off-Page Authority. It automatically scans the site for 18 of those items, and you manually check the remaining 21 items that require human judgment (like whether the Google Business Profile is fully optimized).',
      },
      {
        q: 'How do I run an audit? (Step by step)',
        a: '<strong>Step 1:</strong> Go to the SEO Audit page.<br/><br/><strong>Step 2:</strong> Enter the website URL in the field (example: <code>https://arizona-smiles.com</code>).<br/><br/><strong>Step 3:</strong> Click the <strong>"\u26a1 Auto-Scan Site"</strong> button. Wait 30\u201360 seconds \u2014 it\'s checking SSL, meta tags, headings, images, schema, sitemap, robots.txt, and running Google PageSpeed.<br/><br/><strong>Step 4:</strong> Review the results. Items in the <strong>AUTO-DETECTED</strong> section will be checked (\u2705) or unchecked (\u274c) automatically. Each one shows a detail line explaining what was found.<br/><br/><strong>Step 5:</strong> Scroll down to the <strong>MANUAL REVIEW</strong> items in each section. Check off the ones that pass based on your own knowledge of the site.<br/><br/><strong>Step 6:</strong> (Optional) Add target keywords and competitor URLs at the bottom.<br/><br/><strong>Step 7:</strong> Click <strong>"Generate & Copy Audit Brief"</strong>. The full audit report is now in your clipboard.',
      },
      {
        q: 'What do the colors and labels mean?',
        a: '<strong style="color:#13d678">AUTO-DETECTED</strong> \u2014 These items were checked automatically by the scanner. The tool fetched the website and analyzed the HTML code.<br/><br/><strong style="color:#f59e0b">MANUAL REVIEW</strong> \u2014 These items require you to check them yourself. The scanner can\'t determine things like "is the Google Business Profile optimized" or "does the blog publish regularly" \u2014 only a human can verify that.<br/><br/><strong style="color:#ef4444">CRITICAL</strong> \u2014 Red badge means this item has a high impact on SEO rankings. Fix these first.<br/><br/><strong>The score ring</strong> on the right shows the overall percentage of items passing. Below 50% = red, 50\u201379% = amber, 80%+ = green.',
      },
      {
        q: 'What do I do with the audit brief after copying it?',
        a: 'You have two great options:<br/><br/><strong>Option A \u2014 Feed it to Claude (AI):</strong> Open claude.ai, paste the audit brief, and say: <em>"Based on this SEO audit, create a prioritized 90-day action plan with content briefs for the top 5 opportunities."</em> Claude will turn the raw audit data into a client-ready strategy.<br/><br/><strong>Option B \u2014 Use it as a client report:</strong> Paste the brief into a Google Doc or Word document, clean it up, add your branding, and send it to the client as their SEO status report.',
      },
      {
        q: 'The scan says "Core Web Vitals failing" \u2014 what does that mean?',
        a: 'Core Web Vitals are Google\'s speed metrics. The three key numbers are:<br/><br/><strong>LCP (Largest Contentful Paint):</strong> How fast the main content loads. Should be under 2.5 seconds.<br/><strong>CLS (Cumulative Layout Shift):</strong> How much the page layout jumps around while loading. Should be under 0.1.<br/><strong>INP (Interaction to Next Paint):</strong> How fast the page responds when you click something. Should be under 200ms.<br/><br/>Common fixes: compress images, use a caching plugin (WP Rocket, LiteSpeed Cache), defer JavaScript, and switch to a faster hosting plan.',
      },
      {
        q: 'What does "thin content" mean?',
        a: 'Google considers a page "thin" if it has very little text content \u2014 usually under 300 words. The scanner counts the words on the homepage. If it\'s under 300, the page probably doesn\'t give Google enough information to rank it well. The fix is to add more useful content: service overviews, trust signals, a welcome message from the doctor, patient benefits, etc.',
      },
      {
        q: 'Can I scan the same site multiple times?',
        a: 'Yes. Click "Reset" to clear all results, then scan again. This is useful when you\'ve made fixes and want to see if the score improved.',
      },
    ],
  },
  {
    id: 'workflow',
    icon: '\ud83d\udcca',
    title: 'Putting It All Together',
    questions: [
      {
        q: 'What\'s the recommended workflow for a new client?',
        a: '<strong>1. Run the SEO Audit</strong> \u2014 Enter their URL, scan, review results, check manual items, generate the brief.<br/><br/><strong>2. Fix critical issues first</strong> \u2014 Look at all the red CRITICAL items. These are your priority fixes.<br/><br/><strong>3. Generate schema markup</strong> \u2014 Use the Schema Generator to create LocalBusiness schema for the homepage, then FAQ and Service schema for key pages.<br/><br/><strong>4. Feed the audit to Claude</strong> \u2014 Paste the brief into Claude and ask for a 90-day action plan. Use it to prioritize content creation, on-page fixes, and local SEO improvements.<br/><br/><strong>5. Re-audit monthly</strong> \u2014 Run the audit again each month to track progress and show the client their score improving.',
      },
      {
        q: 'How often should I run audits?',
        a: 'Run a full audit when you first onboard a client, then once a month to track progress. If you make major changes (redesign, migration, new pages), run one immediately after to catch any issues.',
      },
      {
        q: 'Can I use these tools for non-dental websites?',
        a: 'Yes. The audit tool works on any website. The Schema Generator has dental-specific service presets, but the actual schema output follows standard Schema.org vocabulary that works for any local business. You can type in any service name \u2014 the presets are just there for convenience.',
      },
    ],
  },
];

function FAQItem({ q, a, isOpen, onClick }) {
  return (
    <div style={{
      borderBottom: '1px solid var(--border)',
      transition: 'background 0.15s',
    }}>
      <button onClick={onClick} style={{
        width: '100%', padding: '16px 20px', border: 'none', cursor: 'pointer',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        background: 'transparent', color: 'var(--text-primary)', textAlign: 'left',
        gap: 16,
      }}>
        <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.5 }}>{q}</span>
        <span style={{
          fontSize: 18, color: 'var(--text-muted)', flexShrink: 0,
          transition: 'transform 0.25s',
          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
        }}>+</span>
      </button>
      {isOpen && (
        <div style={{
          padding: '0 20px 18px',
          animation: 'fadeInUp 0.2s ease-out',
        }}>
          <div
            style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.75 }}
            dangerouslySetInnerHTML={{ __html: a }}
          />
        </div>
      )}
    </div>
  );
}

export default function FAQPage() {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (id) => {
    setOpenItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const expandAll = () => {
    const all = {};
    sections.forEach(s => s.questions.forEach((_, i) => { all[s.id + '-' + i] = true; }));
    setOpenItems(all);
  };

  const collapseAll = () => setOpenItems({});

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: 800, margin: '0 auto', padding: '24px' }}>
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
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #059669, #34d399)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>?</div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>How to Use This Toolkit</h1>
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Step-by-step guides for every tool. Click any question to see the answer.
        </p>
        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button onClick={expandAll} style={{ padding: '6px 14px', background: 'rgba(19,214,120,0.1)', border: '1px solid rgba(19,214,120,0.2)', borderRadius: 6, fontSize: 12, fontWeight: 600, color: 'var(--accent-blue)', cursor: 'pointer' }}>Expand all</button>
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
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(19,214,120,0.4)'; e.currentTarget.style.color = 'var(--accent-blue)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
          >
            {s.icon} {s.title}
          </a>
        ))}
      </div>

      {/* FAQ Sections */}
      {sections.map((section, si) => (
        <div key={section.id} id={section.id}
          className={`fade-in fade-in-delay-${Math.min(si + 1, 3)}`}
          style={{ marginBottom: 24, background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', background: 'rgba(255,255,255,0.02)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 20 }}>{section.icon}</span>
            <h2 style={{ fontSize: 16, fontWeight: 700, margin: 0 }}>{section.title}</h2>
            <span style={{ fontSize: 11, color: 'var(--text-muted)', marginLeft: 'auto' }}>{section.questions.length} questions</span>
          </div>
          {section.questions.map((faq, i) => (
            <FAQItem
              key={i}
              q={faq.q}
              a={faq.a}
              isOpen={!!openItems[section.id + '-' + i]}
              onClick={() => toggleItem(section.id + '-' + i)}
            />
          ))}
        </div>
      ))}

      {/* Still need help */}
      <div className="fade-in" style={{
        background: 'rgba(19,214,120,0.06)', borderRadius: 14,
        border: '1px solid rgba(19,214,120,0.15)', padding: 24, textAlign: 'center',
        marginTop: 12,
      }}>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
          Still have questions? Open <a href="https://claude.ai" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>claude.ai</a> and paste your audit results or schema output &mdash; Claude can help you troubleshoot any issues.
        </p>
      </div>

      <div style={{ marginTop: 36, textAlign: 'center', fontSize: 12, color: 'var(--text-muted)' }}>
        Built for Concepcion.Work dental marketing clients
      </div>
    </div>
  );
}
