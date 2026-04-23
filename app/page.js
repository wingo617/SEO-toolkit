'use client';
import Link from 'next/link';

const tools = [
  {
    title: 'Schema Markup Generator',
    description: 'Generate valid JSON-LD structured data for dental practice websites. Supports LocalBusiness, FAQ, Service, and Breadcrumb schema types.',
    href: '/schema',
    icon: '{ }',
    gradient: 'linear-gradient(135deg, #1e40af, #3b82f6)',
    tag: 'Structured Data',
  },
  {
    title: 'SEO Audit Brief Generator',
    description: '39-point checklist across Technical, On-Page, Local, Content, and Off-Page SEO. Generate prioritized action plans for any client.',
    href: '/audit',
    icon: '🔍',
    gradient: 'linear-gradient(135deg, #7c3aed, #a78bfa)',
    tag: 'Site Audits',
  },
  {
    title: 'AI SEO System SOP',
    description: 'Content workflow, schema guide, audit process, and a copy-paste AI prompt library. The full playbook.',
    href: '/sop',
    icon: 'SOP',
    gradient: 'linear-gradient(135deg, #dc2626, #f97316)',
    tag: 'Playbook',
  },
  {
    title: 'How to Use This Toolkit',
    description: 'Step-by-step guides, FAQs, and tips for using every tool. Start here if you\'re new.',
    href: '/faq',
    icon: '?',
    gradient: 'linear-gradient(135deg, #059669, #34d399)',
    tag: 'Guide',
  },
];

export default function Home() {
  return (
    <div style={{ position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
      {/* Glow effect */}
      <div style={{ position: 'fixed', top: '-20%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '600px', background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)', pointerEvents: 'none', zIndex: 0 }} />

      <div className="fade-in" style={{ textAlign: 'center', marginBottom: 48, position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 16px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)', borderRadius: 20, marginBottom: 20, fontSize: 12, fontWeight: 600, color: 'var(--accent-blue)', letterSpacing: '0.08em' }}>
          CONCEPCION.WORK
        </div>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 52px)', fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.1, marginBottom: 16 }}>
          SEO Toolkit
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-secondary)', maxWidth: 480, margin: '0 auto', lineHeight: 1.6 }}>
          AI-powered tools for dental marketing SEO. Generate schema markup, run audits, and build content briefs — all in one place.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 20, maxWidth: 780, width: '100%', position: 'relative', zIndex: 1 }}>
        {tools.map((tool, i) => (
          <Link href={tool.href} key={tool.href}>
            <div
              className={`fade-in fade-in-delay-${i + 1}`}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: 28,
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                height: '100%',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)';
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(0,0,0,0.3)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)';
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12,
                  background: tool.gradient,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, fontWeight: 700, color: 'white',
                  fontFamily: 'var(--font-mono)',
                }}>
                  {tool.icon}
                </div>
                <div>
                  <span style={{ fontSize: 10, fontWeight: 600, color: 'var(--accent-blue)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>{tool.tag}</span>
                  <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{tool.title}</h2>
                </div>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0 }}>
                {tool.description}
              </p>
              <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 600, color: 'var(--accent-blue)' }}>
                Open tool <span style={{ fontSize: 16 }}>→</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="fade-in fade-in-delay-3" style={{ marginTop: 48, fontSize: 12, color: 'var(--text-muted)', textAlign: 'center' }}>
        Built for Concepcion.Work dental marketing clients
      </div>
    </div>
  );
}
