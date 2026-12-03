const fs = require('fs');
const path = require('path');
const { MASTER_CATALOG } = require('../js/catalogData.js');

const CATEGORY_HTML_PATH = path.join(__dirname, '../category-template.html');
let baseHtml = null;

function getBaseHtml() {
  if (!baseHtml) {
    try {
      baseHtml = fs.readFileSync(CATEGORY_HTML_PATH, 'utf8');
    } catch (e) {
      console.error('Failed to load category.html:', e.message);
      baseHtml = '';
    }
  }
  return baseHtml;
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function truncateWords(text, maxLen) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  let cut = clean.slice(0, maxLen + 1);
  const sp = cut.lastIndexOf(' ');
  cut = sp > Math.floor(maxLen * 0.5) ? cut.slice(0, sp) : clean.slice(0, maxLen);
  return cut
    .replace(/[\s\-–—|:;,./&]+$/, '')
    .replace(/\s+(?:with|and|for|of|in|on|to|the|a|an)$/i, '')
    .replace(/[\s\-–—|:;,./&]+$/, '')
    .trim();
}

function normalizeAssetSrc(src) {
  const s = String(src || '').trim();
  if (!s || s.startsWith('/') || /^https?:/i.test(s) || /^data:/i.test(s)) return s;
  return '/' + s;
}

function getCategoryProducts(categoryName) {
  const allItems = Array.isArray(MASTER_CATALOG) ? MASTER_CATALOG : [];
  if (!categoryName || categoryName === 'All') return allItems;
  const norm = String(categoryName).toLowerCase().replace(/[^a-z0-9]/g, '');
  return allItems.filter(item => {
    if (!item || !item.tags) return false;
    const tags = Array.isArray(item.tags) ? item.tags : [item.tags];
    return tags.some(t => {
      const normTag = String(t).toLowerCase().replace(/[^a-z0-9]/g, '');
      return normTag.includes(norm) || norm.includes(normTag);
    });
  });
}

const CATEGORY_DESCRIPTIONS = {
  'Hand Embroidered Blouses': 'Explore bespoke handcrafted bridal blouses, zardozi embroidery & custom-fitted couture tailored by master artisans in Coimbatore & Tiruppur.',
  'Bridal Blouse & Maggam Work': 'Signature South Indian bridal blouse tailoring, heirloom maggam zardozi threadwork, padded trial fittings, and 48-hr express delivery.',
  'Machine Embroidered Blouse': 'Precision computer-guided machine embroidery blouses with clean geometric borders and floral motifs at accessible atelier pricing.',
  'Lehengas & Festive Couture': 'Custom bridal lehenga tailoring, flared wedding skirts, handcrafted blouses, and festive dupattas in Coimbatore & Tiruppur.',
  'Kurtis & Chudidhar': 'Designer bridal trousseau kurtis, custom salwar suits, chudidhars, and festive occasion wear tailored to your perfect fit.',
  'Zardozi Work': 'Intricate hand zardozi metallic wire embroidery, kundan stones, cutwork back necks, and antique gold threadwork on pure silk.',
  'Frocks & Gowns': 'Bespoke evening gowns, wedding reception frocks, and festive ethnic dresses tailored by Sree Designers.'
};

const KNOWN_CATEGORY_KEYS = new Set([
  ...Object.keys(CATEGORY_DESCRIPTIONS),
  'Boat Neck',
  'Puff Sleeve',
  'Cutwork',
  'V-Neck',
  'Off-Shoulder',
  'Sweetheart Neck'
].map(s => s.toLowerCase()));

const CATEGORY_REDIRECTS = {
  lehengas: '/category?cat=Lehengas%20%26%20Festive%20Couture',
  alterations: '/category?cat=Bridal%20Blouse%20%26%20Maggam%20Work'
};

function renderCardsHtml(items, catName) {
  if (!items || items.length === 0) {
    const safeCat = escapeHtml(catName);
    const encodedCat = encodeURIComponent(catName);
    return `
          <div class="bespoke-enquiry-box">
            <h3>Bespoke Custom Tailoring Available</h3>
            <p>Looking for a one-of-a-kind design in <strong>${safeCat}</strong>? Our master artisans craft bespoke blouses, lehengas &amp; bridal wear to your exact measurements.</p>
            <a href="https://wa.me/919976344673?text=Hi%20Sree%20Designers,%20I%20am%20looking%20for%20custom%20designs%20under%20${encodedCat}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp-bespoke">
              💬 Enquire on WhatsApp →
            </a>
          </div>
        `;
  }

  return items.map((item, idx) => {
    const salePrice = parseFloat(item.starting_price) || 1800;
    const rawImg = normalizeAssetSrc(item.main_image_url) || '/assets/images/service_bridal.webp';
    const safeImg = escapeHtml(rawImg);
    const cleanTitle = (item.title || 'Custom Garment').replace(/\s+/g, ' ').trim();
    const cleanDesc = (item.description || 'Handcrafted bespoke garment tailored to perfection.').replace(/(?:&;)+/g, ' ').replace(/\s+/g, ' ').trim();
    const safeTitle = escapeHtml(cleanTitle);
    const safeDesc = escapeHtml(cleanDesc);
    const safeId = encodeURIComponent(String(item.id || item.slug || ''));
    const safeIg = item.instagram_url ? escapeHtml(item.instagram_url) : '';
    const loadingAttr = idx < 2 ? 'eager' : 'lazy';

    return `
          <div class="cat-product-card">
            <div class="cat-product-img-wrap" style="position:relative; aspect-ratio:1/1; background:#faf8f5; display:flex; align-items:center; justify-content:center;">
              <img src="${safeImg}" alt="${safeTitle}" class="cat-product-img" width="400" height="400" loading="${loadingAttr}" decoding="async" style="aspect-ratio:1/1; object-fit:cover; object-position:center 20%; padding:0; box-sizing:border-box;" onerror="this.src='/assets/images/service_bridal.webp'">
              ${safeIg ? `
                <a href="${safeIg}" target="_blank" rel="noopener noreferrer" class="cat-ig-badge" title="View original post on Instagram" onclick="event.stopPropagation();" style="position:absolute; top:12px; right:12px; background:rgba(28,27,24,0.78); color:#fff; font-size:0.72rem; font-weight:600; padding:4px 10px; border-radius:999px; backdrop-filter:blur(6px); display:flex; align-items:center; gap:5px; text-decoration:none; z-index:3; border:1px solid rgba(255,255,255,0.2);">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                  <span>Instagram</span>
                </a>
              ` : ''}
            </div>
            <div class="cat-product-body">
              <div>
                <h3 class="cat-product-title">${safeTitle}</h3>
                <div class="price-row">
                  <span class="price-sale">Starting from ₹${salePrice.toLocaleString('en-IN')}</span>
                </div>
                <p class="cat-product-desc">${safeDesc}</p>
                ${safeIg ? `
                  <div style="margin-top:6px;">
                    <a href="${safeIg}" target="_blank" rel="noopener noreferrer" style="display:inline-flex; align-items:center; gap:4px; font-size:0.78rem; color:#b98c14; font-weight:600; text-decoration:none;">
                      <span>📸 View Post on Instagram ↗</span>
                    </a>
                  </div>
                ` : ''}
              </div>
              <a href="/product?id=${safeId}" class="btn-view-product">Explore Design →</a>
            </div>
          </div>`;
  }).join('');
}

module.exports = (req, res) => {
  const html = getBaseHtml();
  if (!html) {
    return res.status(500).send('Internal Server Error: Missing category template.');
  }

  const rawCat = (req.query.cat || '').trim();
  const aliasTarget = CATEGORY_REDIRECTS[rawCat.toLowerCase()];
  if (aliasTarget) {
    res.setHeader('Location', aliasTarget);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    return res.status(301).end();
  }

  const isBareCategory = !rawCat;
  const catName = (isBareCategory ? 'Hand Embroidered Blouses' : rawCat).slice(0, 80);
  const TITLE_SUFFIX = ' | Sree Designers';
  const cleanTitle = isBareCategory
    ? 'Bridal Blouse & Maggam Catalog | Sree Designers'
    : `${truncateWords(catName, 60 - TITLE_SUFFIX.length)}${TITLE_SUFFIX}`;
  const canonicalUrl = isBareCategory
    ? 'https://sreedesigners.in/category'
    : `https://sreedesigners.in/category?cat=${encodeURIComponent(catName)}`;
  const rawDesc = isBareCategory
    ? 'Browse handcrafted bridal blouses, aari maggam work & lehengas in Coimbatore & Tiruppur with custom padded cup trial fittings.'
    : (CATEGORY_DESCRIPTIONS[catName] || `Explore bespoke ${catName} designs tailored by master artisans at Sree Designers Coimbatore & Tiruppur boutiques.`);
  const catDesc = truncateWords(rawDesc, 155);

  const items = getCategoryProducts(catName);
  const isKnown = isBareCategory || KNOWN_CATEGORY_KEYS.has(catName.toLowerCase());
  const shouldNoindex = items.length === 0 && !isKnown;

  let modified = html;

  // 1. Replace <title> (<=60 chars)
  modified = modified.replace(
    /<title>.*?<\/title>/i,
    `<title>${escapeHtml(cleanTitle)}</title>`
  );

  // 2. Replace <link rel="canonical" ...>
  modified = modified.replace(
    /<link\s+rel="canonical"[^>]*>/i,
    `<link rel="canonical" id="pageCanonical" href="${canonicalUrl}">`
  );

  // 3. Replace <meta name="description" ...> (<=155 chars)
  modified = modified.replace(
    /<meta\s+name="description"\s+content="[^"]*"/i,
    `<meta name="description" content="${escapeHtml(catDesc)}"`
  );

  // 4. Replace OpenGraph & Twitter tags
  modified = modified.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"/i,
    `<meta property="og:title" content="${escapeHtml(cleanTitle)}"`
  );
  modified = modified.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"/i,
    `<meta property="og:description" content="${escapeHtml(catDesc)}"`
  );
  modified = modified.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"/i,
    `<meta property="og:url" content="${canonicalUrl}"`
  );
  modified = modified.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"/i,
    `<meta name="twitter:title" content="${escapeHtml(cleanTitle)}"`
  );
  modified = modified.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"/i,
    `<meta name="twitter:description" content="${escapeHtml(catDesc)}"`
  );

  if (shouldNoindex) {
    res.setHeader('X-Robots-Tag', 'noindex, follow');
    modified = modified.replace(
      /<meta\s+name="robots"\s+content="[^"]*"/i,
      '<meta name="robots" content="noindex, follow"'
    );
  }

  // 5. Server-render ItemList JSON-LD schema
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `${catName} Collection`,
    "url": canonicalUrl,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, idx) => {
      const absImg = item.main_image_url
        ? (item.main_image_url.startsWith('http') ? item.main_image_url : `https://sreedesigners.in/${item.main_image_url.replace(/^\//, '')}`)
        : 'https://sreedesigners.in/assets/images/service_bridal.webp';
      return {
        "@type": "ListItem",
        "position": idx + 1,
        "url": `https://sreedesigners.in/product?id=${encodeURIComponent(String(item.id || item.slug || ''))}`,
        "name": item.title || 'Custom Garment',
        "image": absImg
      };
    })
  };
  modified = modified.replace(
    /<\/head>/i,
    `  <script type="application/ld+json" id="seo-schema-category-list">\n${JSON.stringify(itemListSchema, null, 2)}\n  </script>\n</head>`
  );

  // 6. Replace Category Badge, H1, Subtitle, Breadcrumb, and H2 section heading
  modified = modified.replace(
    /<span\s+class="cat-badge"\s+id="catBadge">.*?<\/span>/i,
    `<span class="cat-badge" id="catBadge">CATEGORY · ${escapeHtml(catName.toUpperCase())}</span>`
  );
  modified = modified.replace(
    /<h1\s+class="cat-title"\s+id="catTitle">.*?<\/h1>/i,
    `<h1 class="cat-title" id="catTitle">${escapeHtml(catName)}</h1>`
  );
  modified = modified.replace(
    /<p\s+class="cat-sub"\s+id="catSubtitle">.*?<\/p>/i,
    `<p class="cat-sub" id="catSubtitle">${escapeHtml(catDesc)}</p>`
  );
  modified = modified.replace(
    /<span(?:\s+class="[^"]*")?\s+id="breadcrumbCat">.*?<\/span>/i,
    `<span id="breadcrumbCat">${escapeHtml(catName)}</span>`
  );
  const sectionHeadingText = items.length > 0
    ? `Curated ${escapeHtml(catName)} Designs (${items.length})`
    : `Custom ${escapeHtml(catName)} Tailoring`;
  modified = modified.replace(
    /<h2\s+class="cat-section-heading"\s+id="catSectionHeading">.*?<\/h2>/i,
    `<h2 class="cat-section-heading" id="catSectionHeading">${sectionHeadingText}</h2>`
  );

  // 7. Server-render product cards inside #catProductsGrid (tagged data-ssr="true")
  const cardsHtml = renderCardsHtml(items, catName);
  modified = modified.replace(
    /<div\s+class="cat-products-grid"\s+id="catProductsGrid">[\s\S]*?<\/div>/i,
    `<div class="cat-products-grid" id="catProductsGrid" data-ssr="true" data-ssr-cat="${escapeHtml(catName)}">\n${cardsHtml}\n    </div>`
  );

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
  return res.status(200).send(modified);
};
