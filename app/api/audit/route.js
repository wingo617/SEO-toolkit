import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { url } = await request.json();
    if (!url) return NextResponse.json({ error: 'URL is required' }, { status: 400 });

    // Normalize URL
    let targetUrl = url.trim();
    if (!targetUrl.startsWith('http')) targetUrl = 'https://' + targetUrl;

    const results = {};
    const details = {};

    // 1. Fetch the homepage HTML
    let html = '';
    let finalUrl = targetUrl;
    let isHttps = false;
    let responseStatus = 0;
    let redirectCount = 0;

    try {
      const res = await fetch(targetUrl, {
        redirect: 'follow',
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SEOAuditBot/1.0)' },
        signal: AbortSignal.timeout(15000),
      });
      html = await res.text();
      finalUrl = res.url;
      isHttps = finalUrl.startsWith('https://');
      responseStatus = res.status;
      redirectCount = res.redirected ? 1 : 0;
    } catch (e) {
      details.fetch_error = e.message;
    }

    // 2. SSL Check
    results.ssl = isHttps;
    details.ssl = isHttps ? 'Site loads over HTTPS' : 'Site does not use HTTPS';

    // 3. Parse HTML for on-page signals
    if (html) {
      // Title tag
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const title = titleMatch ? titleMatch[1].trim().replace(/\s+/g, ' ') : '';
      results.title_tags = title.length > 0 && title.length <= 60;
      details.title_tags = title
        ? `"${title}" (${title.length} chars${title.length > 60 ? ' — too long, should be ≤60' : ''})`
        : 'No title tag found';

      // Meta description
      const metaDescMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([\s\S]*?)["'][^>]*>/i)
        || html.match(/<meta[^>]*content=["']([\s\S]*?)["'][^>]*name=["']description["'][^>]*>/i);
      const metaDesc = metaDescMatch ? metaDescMatch[1].trim().replace(/\s+/g, ' ') : '';
      results.meta_desc = metaDesc.length > 0 && metaDesc.length <= 155;
      details.meta_desc = metaDesc
        ? `"${metaDesc.substring(0, 80)}${metaDesc.length > 80 ? '...' : ''}" (${metaDesc.length} chars${metaDesc.length > 155 ? ' — too long' : ''})`
        : 'No meta description found';

      // H1 tags
      const h1Matches = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/gi) || [];
      const h1Texts = h1Matches.map(h => h.replace(/<[^>]*>/g, '').trim()).filter(Boolean);
      results.h1 = h1Texts.length === 1;
      details.h1 = h1Texts.length === 0
        ? 'No H1 tag found'
        : h1Texts.length === 1
          ? `H1: "${h1Texts[0].substring(0, 60)}${h1Texts[0].length > 60 ? '...' : ''}"`
          : `${h1Texts.length} H1 tags found (should be exactly 1): ${h1Texts.map(h => `"${h.substring(0, 40)}"`).join(', ')}`;

      // H2/H3 structure
      const h2Matches = html.match(/<h2[^>]*>([\s\S]*?)<\/h2>/gi) || [];
      const h3Matches = html.match(/<h3[^>]*>([\s\S]*?)<\/h3>/gi) || [];
      results.h2_h3 = h2Matches.length >= 2;
      details.h2_h3 = `Found ${h2Matches.length} H2s and ${h3Matches.length} H3s${h2Matches.length < 2 ? ' — needs more heading structure' : ''}`;

      // Image alt text
      const imgMatches = html.match(/<img[^>]*>/gi) || [];
      const imgsWithAlt = imgMatches.filter(img => /alt=["'][^"']+["']/i.test(img)).length;
      const imgsWithoutAlt = imgMatches.length - imgsWithAlt;
      results.alt_text = imgMatches.length === 0 || imgsWithoutAlt <= Math.floor(imgMatches.length * 0.1);
      details.alt_text = imgMatches.length === 0
        ? 'No images found'
        : `${imgsWithAlt}/${imgMatches.length} images have alt text${imgsWithoutAlt > 0 ? ` (${imgsWithoutAlt} missing)` : ''}`;

      // Internal links
      const domain = new URL(finalUrl).hostname;
      const linkMatches = html.match(/<a[^>]*href=["']([^"']*?)["'][^>]*>/gi) || [];
      let internalLinks = 0;
      linkMatches.forEach(link => {
        const hrefMatch = link.match(/href=["']([^"']*?)["']/i);
        if (hrefMatch) {
          const href = hrefMatch[1];
          if (href.startsWith('/') || href.includes(domain)) internalLinks++;
        }
      });
      results.internal_links = internalLinks >= 3;
      details.internal_links = `${internalLinks} internal links found${internalLinks < 3 ? ' — add more for better crawlability' : ''}`;

      // Canonical tag
      const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*?)["'][^>]*>/i)
        || html.match(/<link[^>]*href=["']([^"']*?)["'][^>]*rel=["']canonical["'][^>]*>/i);
      results.canonical = !!canonicalMatch;
      details.canonical = canonicalMatch ? `Canonical: ${canonicalMatch[1]}` : 'No canonical tag found';

      // Schema / structured data
      const schemaMatches = html.match(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi) || [];
      let schemaTypes = [];
      schemaMatches.forEach(s => {
        try {
          const content = s.replace(/<script[^>]*>/i, '').replace(/<\/script>/i, '');
          const json = JSON.parse(content);
          if (json['@type']) schemaTypes.push(json['@type']);
          if (json['@graph']) json['@graph'].forEach(g => { if (g['@type']) schemaTypes.push(g['@type']); });
        } catch (e) {}
      });
      results.structured_data = schemaMatches.length > 0;
      details.structured_data = schemaMatches.length > 0
        ? `${schemaMatches.length} schema block(s) found: ${schemaTypes.join(', ') || 'types unreadable'}`
        : 'No JSON-LD structured data found';

      // LocalBusiness schema check
      const hasLocalBusiness = schemaTypes.some(t =>
        ['LocalBusiness', 'Dentist', 'Orthodontist', 'MedicalBusiness', 'Physician', 'HealthAndBeautyBusiness'].includes(t)
      );
      results.local_schema = hasLocalBusiness;
      details.local_schema = hasLocalBusiness
        ? `LocalBusiness schema found (${schemaTypes.filter(t => ['LocalBusiness','Dentist','Orthodontist','MedicalBusiness'].includes(t)).join(', ')})`
        : 'No LocalBusiness/Dentist schema found on homepage';

      // Viewport / mobile meta tag
      const viewportMatch = html.match(/<meta[^>]*name=["']viewport["'][^>]*>/i);
      results.mobile = !!viewportMatch;
      details.mobile = viewportMatch ? 'Viewport meta tag present' : 'No viewport meta tag — likely not mobile-friendly';

      // Hreflang
      const hreflangMatch = html.match(/hreflang/i);
      results.hreflang = true; // No hreflang needed for most dental sites
      details.hreflang = hreflangMatch ? 'Hreflang tags detected' : 'No hreflang (not needed for single-language sites)';

      // Word count (rough)
      const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
      if (bodyMatch) {
        const textContent = bodyMatch[1].replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
        const wordCount = textContent.split(' ').filter(w => w.length > 0).length;
        results.thin_content = wordCount >= 300;
        details.thin_content = `Homepage has ~${wordCount} words${wordCount < 300 ? ' — considered thin content' : ''}`;
      }

      // Check for phone number (NAP signal)
      const phoneMatch = html.match(/(\(\d{3}\)\s*\d{3}[-.]?\d{4}|\d{3}[-.]?\d{3}[-.]?\d{4})/);
      details.nap = phoneMatch ? `Phone found: ${phoneMatch[0]}` : 'No phone number detected on homepage';

      // Location keywords in title
      const cityWords = ['dental', 'dentist', 'orthodont'];
      const titleLower = title.toLowerCase();
      const hasLocationKeyword = cityWords.some(w => titleLower.includes(w));
      details.local_keywords = hasLocationKeyword
        ? 'Dental/dentist keywords found in title tag'
        : 'No dental keywords in title tag';
    }

    // 4. Check robots.txt
    try {
      const robotsUrl = new URL('/robots.txt', finalUrl).href;
      const robotsRes = await fetch(robotsUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SEOAuditBot/1.0)' },
        signal: AbortSignal.timeout(8000),
      });
      if (robotsRes.ok) {
        const robotsTxt = await robotsRes.text();
        results.robots = robotsTxt.toLowerCase().includes('user-agent');
        details.robots = 'robots.txt found and accessible';

        // Check for sitemap reference in robots.txt
        const sitemapInRobots = robotsTxt.toLowerCase().includes('sitemap');
        details.sitemap_hint = sitemapInRobots ? 'Sitemap referenced in robots.txt' : '';
      } else {
        results.robots = false;
        details.robots = `robots.txt returned ${robotsRes.status}`;
      }
    } catch (e) {
      results.robots = false;
      details.robots = 'Could not fetch robots.txt';
    }

    // 5. Check sitemap
    try {
      const sitemapUrl = new URL('/sitemap.xml', finalUrl).href;
      const sitemapRes = await fetch(sitemapUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SEOAuditBot/1.0)' },
        signal: AbortSignal.timeout(8000),
      });
      if (sitemapRes.ok) {
        const sitemapText = await sitemapRes.text();
        const urlCount = (sitemapText.match(/<url>/gi) || []).length;
        const sitemapIndexCount = (sitemapText.match(/<sitemap>/gi) || []).length;
        results.sitemap = true;
        details.sitemap = sitemapIndexCount > 0
          ? `Sitemap index found with ${sitemapIndexCount} sub-sitemaps`
          : `Sitemap found with ${urlCount} URLs`;
      } else {
        // Try sitemap_index.xml
        const altUrl = new URL('/sitemap_index.xml', finalUrl).href;
        const altRes = await fetch(altUrl, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; SEOAuditBot/1.0)' },
          signal: AbortSignal.timeout(8000),
        });
        if (altRes.ok) {
          results.sitemap = true;
          details.sitemap = 'Sitemap index found at /sitemap_index.xml';
        } else {
          results.sitemap = false;
          details.sitemap = 'No sitemap found at /sitemap.xml or /sitemap_index.xml';
        }
      }
    } catch (e) {
      results.sitemap = false;
      details.sitemap = 'Could not fetch sitemap';
    }

    // 6. Google PageSpeed Insights API (free, no key needed)
    try {
      const psiUrl = `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(finalUrl)}&strategy=mobile&category=performance&category=accessibility&category=seo`;
      const psiRes = await fetch(psiUrl, { signal: AbortSignal.timeout(60000) });
      if (psiRes.ok) {
        const psi = await psiRes.json();
        const metrics = psi.lighthouseResult?.audits;
        const categories = psi.lighthouseResult?.categories;

        if (metrics) {
          // Core Web Vitals
          const lcp = metrics['largest-contentful-paint']?.numericValue;
          const cls = metrics['cumulative-layout-shift']?.numericValue;
          const inp = metrics['interaction-to-next-paint']?.numericValue;
          const fcp = metrics['first-contentful-paint']?.numericValue;
          const tbt = metrics['total-blocking-time']?.numericValue;

          const lcpPass = lcp && lcp <= 2500;
          const clsPass = cls !== undefined && cls <= 0.1;

          results.speed = lcpPass && clsPass;
          details.speed = [
            lcp ? `LCP: ${(lcp / 1000).toFixed(1)}s${lcpPass ? ' ✓' : ' ✗ (>2.5s)'}` : null,
            cls !== undefined ? `CLS: ${cls.toFixed(3)}${clsPass ? ' ✓' : ' ✗ (>0.1)'}` : null,
            fcp ? `FCP: ${(fcp / 1000).toFixed(1)}s` : null,
            tbt ? `TBT: ${Math.round(tbt)}ms` : null,
          ].filter(Boolean).join(' | ');

          // Performance score
          const perfScore = categories?.performance?.score;
          if (perfScore !== undefined) {
            details.speed += ` | Performance: ${Math.round(perfScore * 100)}/100`;
          }

          // Mobile-friendly (SEO score from Lighthouse includes mobile checks)
          const seoScore = categories?.seo?.score;
          if (seoScore !== undefined) {
            details.mobile = (details.mobile || '') + ` | Lighthouse SEO: ${Math.round(seoScore * 100)}/100`;
          }
        }
      }
    } catch (e) {
      details.speed_error = 'PageSpeed API timed out — try again or check manually';
    }

    return NextResponse.json({
      url: finalUrl,
      status: responseStatus,
      results,
      details,
      timestamp: new Date().toISOString(),
    });

  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
