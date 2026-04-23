'use client';
import { useState } from 'react';
import Link from 'next/link';

const SCHEMA_TYPES = [
  { value: 'dentist', label: 'Dentist / Dental Practice' },
  { value: 'orthodontist', label: 'Orthodontist' },
  { value: 'faq', label: 'FAQ Page' },
  { value: 'service', label: 'Service Page' },
  { value: 'breadcrumb', label: 'Breadcrumb List' },
];

const SERVICES_PRESETS = [
  'General Dentistry', 'Cosmetic Dentistry', 'Dental Implants', 'Invisalign',
  'Teeth Whitening', 'Veneers', 'Root Canal', 'Emergency Dentistry',
  'Pediatric Dentistry', 'Periodontics', 'Oral Surgery', 'Full Mouth Reconstruction',
  'Sedation Dentistry', 'TMJ Treatment', 'Dental Crowns', 'Dental Bridges'
];

function generateSchema(type, data) {
  if (type === 'dentist' || type === 'orthodontist') {
    const schema = {
      '@context': 'https://schema.org',
      '@type': type === 'dentist' ? 'Dentist' : 'Orthodontist',
      name: data.name || 'Practice Name',
      description: data.description || '',
      url: data.url || '',
      telephone: data.phone || '',
      address: {
        '@type': 'PostalAddress',
        streetAddress: data.street || '',
        addressLocality: data.city || '',
        addressRegion: data.state || '',
        postalCode: data.zip || '',
        addressCountry: 'US'
      },
      geo: { '@type': 'GeoCoordinates', latitude: data.lat || '', longitude: data.lng || '' },
      openingHoursSpecification: data.hours ? data.hours.filter(h => h.days && h.open && h.close).map(h => ({
        '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.open, closes: h.close
      })) : [],
      priceRange: data.priceRange || '$$',
      image: data.image || '',
      sameAs: (data.socials || '').split('\n').filter(Boolean),
    };
    if (data.services?.length > 0) {
      schema.makesOffer = data.services.map(s => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s } }));
    }
    if (data.rating && data.reviewCount) {
      schema.aggregateRating = { '@type': 'AggregateRating', ratingValue: data.rating, reviewCount: data.reviewCount };
    }
    return schema;
  }
  if (type === 'faq') {
    return {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: (data.faqs || []).filter(f => f.q && f.a).map(f => ({
        '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a }
      }))
    };
  }
  if (type === 'service') {
    return {
      '@context': 'https://schema.org', '@type': 'Service',
      name: data.serviceName || '', description: data.serviceDesc || '',
      provider: { '@type': 'Dentist', name: data.name || '', url: data.url || '' },
      areaServed: { '@type': 'City', name: data.city || '' },
      url: data.serviceUrl || ''
    };
  }
  if (type === 'breadcrumb') {
    return {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList',
      itemListElement: (data.crumbs || []).filter(c => c.name && c.url).map((c, i) => ({
        '@type': 'ListItem', position: i + 1, name: c.name, item: c.url
      }))
    };
  }
  return {};
}

function Label({ children }) {
  return <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{children}</label>;
}

function Field({ label, value, onChange, placeholder, type = 'text' }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <Label>{label}</Label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}

function Area({ label, value, onChange, placeholder, rows = 3 }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <Label>{label}</Label>
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{ resize: 'vertical' }} />
    </div>
  );
}

function LocalBusinessForm({ data, setData }) {
  const toggleService = (svc) => {
    const current = data.services || [];
    setData({ ...data, services: current.includes(svc) ? current.filter(s => s !== svc) : [...current, svc] });
  };
  const addHour = () => setData({ ...data, hours: [...(data.hours || []), { days: '', open: '', close: '' }] });
  const updateHour = (i, field, val) => {
    const h = [...(data.hours || [])]; h[i] = { ...h[i], [field]: val }; setData({ ...data, hours: h });
  };

  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Field label="Practice Name" value={data.name || ''} onChange={v => setData({ ...data, name: v })} placeholder="ABC Dental" />
        <Field label="Website URL" value={data.url || ''} onChange={v => setData({ ...data, url: v })} placeholder="https://abcdental.com" />
      </div>
      <Area label="Description" value={data.description || ''} onChange={v => setData({ ...data, description: v })} placeholder="A modern family dental practice..." rows={2} />
      <Field label="Phone" value={data.phone || ''} onChange={v => setData({ ...data, phone: v })} placeholder="(555) 123-4567" />
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 8 }}>
        <Field label="Street" value={data.street || ''} onChange={v => setData({ ...data, street: v })} placeholder="123 Main St" />
        <Field label="City" value={data.city || ''} onChange={v => setData({ ...data, city: v })} placeholder="Austin" />
        <Field label="State" value={data.state || ''} onChange={v => setData({ ...data, state: v })} placeholder="TX" />
        <Field label="ZIP" value={data.zip || ''} onChange={v => setData({ ...data, zip: v })} placeholder="78701" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <Field label="Latitude" value={data.lat || ''} onChange={v => setData({ ...data, lat: v })} placeholder="30.2672" />
        <Field label="Longitude" value={data.lng || ''} onChange={v => setData({ ...data, lng: v })} placeholder="-97.7431" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        <Field label="Price Range" value={data.priceRange || ''} onChange={v => setData({ ...data, priceRange: v })} placeholder="$$" />
        <Field label="Rating (e.g. 4.8)" value={data.rating || ''} onChange={v => setData({ ...data, rating: v })} placeholder="4.8" />
        <Field label="Review Count" value={data.reviewCount || ''} onChange={v => setData({ ...data, reviewCount: v })} placeholder="127" />
      </div>
      <Field label="Image URL" value={data.image || ''} onChange={v => setData({ ...data, image: v })} placeholder="https://abcdental.com/office.jpg" />
      <Area label="Social Profiles (one per line)" value={data.socials || ''} onChange={v => setData({ ...data, socials: v })} placeholder={'https://facebook.com/abcdental\nhttps://instagram.com/abcdental'} rows={2} />

      <div style={{ marginBottom: 14 }}>
        <Label>Services Offered</Label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
          {SERVICES_PRESETS.map(s => (
            <button key={s} onClick={() => toggleService(s)}
              style={{
                padding: '6px 14px', borderRadius: 20, border: '1.5px solid',
                fontSize: 12, cursor: 'pointer', fontWeight: 500, transition: 'all 0.15s',
                borderColor: (data.services || []).includes(s) ? 'var(--accent-blue)' : 'var(--border)',
                background: (data.services || []).includes(s) ? 'rgba(19,214,120,0.15)' : 'transparent',
                color: (data.services || []).includes(s) ? 'var(--accent-blue)' : 'var(--text-muted)',
              }}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div style={{ marginBottom: 14 }}>
        <Label>Office Hours</Label>
        {(data.hours || []).map((h, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: 8, marginBottom: 6, marginTop: 4 }}>
            <input value={h.days} onChange={e => updateHour(i, 'days', e.target.value)} placeholder="Mon-Fri" />
            <input value={h.open} onChange={e => updateHour(i, 'open', e.target.value)} placeholder="08:00" />
            <input value={h.close} onChange={e => updateHour(i, 'close', e.target.value)} placeholder="17:00" />
            <button onClick={() => { const hrs = [...data.hours]; hrs.splice(i, 1); setData({ ...data, hours: hrs }); }}
              style={{ padding: '6px 10px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 6, cursor: 'pointer', color: 'var(--accent-red)', fontSize: 16 }}>×</button>
          </div>
        ))}
        <button onClick={addHour} style={{ padding: '8px 16px', background: 'transparent', border: '1.5px dashed var(--border)', borderRadius: 8, fontSize: 12, cursor: 'pointer', color: 'var(--text-muted)', marginTop: 4 }}>+ Add Hours</button>
      </div>
    </>
  );
}

function FAQForm({ data, setData }) {
  const faqs = data.faqs || [{ q: '', a: '' }];
  const update = (i, field, val) => { const f = [...faqs]; f[i] = { ...f[i], [field]: val }; setData({ ...data, faqs: f }); };
  const add = () => setData({ ...data, faqs: [...faqs, { q: '', a: '' }] });
  const remove = (i) => { const f = [...faqs]; f.splice(i, 1); setData({ ...data, faqs: f }); };
  return (
    <>
      {faqs.map((f, i) => (
        <div key={i} style={{ padding: 16, background: 'rgba(255,255,255,0.02)', borderRadius: 10, border: '1px solid var(--border)', marginBottom: 10, position: 'relative' }}>
          {faqs.length > 1 && <button onClick={() => remove(i)} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(239,68,68,0.1)', border: 'none', borderRadius: 6, padding: '2px 8px', cursor: 'pointer', color: 'var(--accent-red)', fontSize: 14 }}>×</button>}
          <Field label={`Question ${i + 1}`} value={f.q} onChange={v => update(i, 'q', v)} placeholder="What is a dental implant?" />
          <Area label="Answer" value={f.a} onChange={v => update(i, 'a', v)} placeholder="A dental implant is a titanium post..." rows={2} />
        </div>
      ))}
      <button onClick={add} style={{ padding: '10px 16px', background: 'transparent', border: '1.5px dashed var(--border)', borderRadius: 8, fontSize: 13, cursor: 'pointer', color: 'var(--text-muted)', width: '100%' }}>+ Add FAQ</button>
    </>
  );
}

function ServiceForm({ data, setData }) {
  return (
    <>
      <Field label="Service Name" value={data.serviceName || ''} onChange={v => setData({ ...data, serviceName: v })} placeholder="Dental Implants" />
      <Area label="Service Description" value={data.serviceDesc || ''} onChange={v => setData({ ...data, serviceDesc: v })} placeholder="Full dental implant placement..." rows={2} />
      <Field label="Service Page URL" value={data.serviceUrl || ''} onChange={v => setData({ ...data, serviceUrl: v })} placeholder="https://abcdental.com/dental-implants" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <Field label="Practice Name" value={data.name || ''} onChange={v => setData({ ...data, name: v })} placeholder="ABC Dental" />
        <Field label="Practice URL" value={data.url || ''} onChange={v => setData({ ...data, url: v })} placeholder="https://abcdental.com" />
      </div>
      <Field label="City Served" value={data.city || ''} onChange={v => setData({ ...data, city: v })} placeholder="Austin" />
    </>
  );
}

function BreadcrumbForm({ data, setData }) {
  const crumbs = data.crumbs || [{ name: '', url: '' }];
  const update = (i, field, val) => { const c = [...crumbs]; c[i] = { ...c[i], [field]: val }; setData({ ...data, crumbs: c }); };
  const add = () => setData({ ...data, crumbs: [...crumbs, { name: '', url: '' }] });
  return (
    <>
      {crumbs.map((c, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 2fr auto', gap: 8, marginBottom: 6 }}>
          <input value={c.name} onChange={e => update(i, 'name', e.target.value)} placeholder={`Level ${i + 1} name`} />
          <input value={c.url} onChange={e => update(i, 'url', e.target.value)} placeholder="https://..." />
          {crumbs.length > 1 && <button onClick={() => { const cr = [...crumbs]; cr.splice(i, 1); setData({ ...data, crumbs: cr }); }} style={{ padding: '6px 10px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: 6, cursor: 'pointer', color: 'var(--accent-red)', fontSize: 16 }}>×</button>}
        </div>
      ))}
      <button onClick={add} style={{ padding: '10px 16px', background: 'transparent', border: '1.5px dashed var(--border)', borderRadius: 8, fontSize: 13, cursor: 'pointer', color: 'var(--text-muted)', width: '100%' }}>+ Add Level</button>
    </>
  );
}

export default function SchemaPage() {
  const [type, setType] = useState('dentist');
  const [data, setData] = useState({ hours: [], services: [], faqs: [{ q: '', a: '' }], crumbs: [{ name: '', url: '' }] });
  const [copied, setCopied] = useState(false);

  const schema = generateSchema(type, data);
  const output = `<script type="application/ld+json">\n${JSON.stringify(schema, null, 2)}\n</script>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(output).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); });
  };

  return (
    <div style={{ position: 'relative', zIndex: 1, maxWidth: 1100, margin: '0 auto', padding: '24px' }}>
      {/* Nav */}
      <div style={{ marginBottom: 24 }}>
        <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: 'var(--text-muted)', transition: 'color 0.2s' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--accent-blue)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}>
          ← Back to Toolkit
        </Link>
      </div>

      {/* Header */}
      <div className="fade-in" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 6 }}>
          <div style={{ width: 40, height: 40, background: 'linear-gradient(135deg, #0a8f4a, #13d678)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 16, fontFamily: 'var(--font-mono)' }}>{'{ }'}</div>
          <h1 style={{ fontSize: 26, fontWeight: 700 }}>Schema Markup Generator</h1>
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>Generate valid JSON-LD structured data for your dental client sites</p>
      </div>

      {/* Schema type selector */}
      <div className="fade-in fade-in-delay-1" style={{ marginBottom: 20 }}>
        <Label>Schema Type</Label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 6 }}>
          {SCHEMA_TYPES.map(t => (
            <button key={t.value} onClick={() => { setType(t.value); setData({ hours: [], services: [], faqs: [{ q: '', a: '' }], crumbs: [{ name: '', url: '' }] }); }}
              style={{
                padding: '8px 16px', borderRadius: 8, border: '1.5px solid',
                fontSize: 13, cursor: 'pointer', fontWeight: 500, transition: 'all 0.15s',
                borderColor: type === t.value ? 'var(--accent-blue)' : 'var(--border)',
                background: type === t.value ? 'var(--accent-blue)' : 'transparent',
                color: type === t.value ? '#fff' : 'var(--text-muted)',
              }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="fade-in fade-in-delay-2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Form */}
        <div style={{ background: 'var(--bg-card)', borderRadius: 14, border: '1px solid var(--border)', padding: 22 }}>
          {(type === 'dentist' || type === 'orthodontist') && <LocalBusinessForm data={data} setData={setData} />}
          {type === 'faq' && <FAQForm data={data} setData={setData} />}
          {type === 'service' && <ServiceForm data={data} setData={setData} />}
          {type === 'breadcrumb' && <BreadcrumbForm data={data} setData={setData} />}
        </div>

        {/* Output */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <Label>JSON-LD Output</Label>
            <button onClick={copyToClipboard}
              style={{
                padding: '7px 18px', border: 'none', borderRadius: 8,
                fontSize: 12, fontWeight: 600, cursor: 'pointer', transition: 'all 0.2s',
                background: copied ? 'var(--accent-emerald)' : 'var(--accent-blue)',
                color: 'white',
              }}>
              {copied ? '✓ Copied!' : 'Copy to Clipboard'}
            </button>
          </div>
          <pre style={{
            background: '#030712', color: '#a5b4fc', padding: 20, borderRadius: 14,
            fontSize: 12, lineHeight: 1.7, overflow: 'auto', maxHeight: 'calc(100vh - 220px)',
            whiteSpace: 'pre-wrap', wordBreak: 'break-word', fontFamily: 'var(--font-mono)',
            border: '1px solid var(--border)',
          }}>
            {output}
          </pre>
          <div style={{ marginTop: 12, padding: 14, background: 'rgba(245,158,11,0.08)', borderRadius: 10, border: '1px solid rgba(245,158,11,0.2)' }}>
            <p style={{ fontSize: 12, color: 'var(--accent-amber)', margin: 0, lineHeight: 1.5 }}>
              <strong>Next:</strong> Paste into your page's {'<head>'} tag, or add via Rank Math → Schema → Custom Schema. Validate at search.google.com/test/rich-results
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
