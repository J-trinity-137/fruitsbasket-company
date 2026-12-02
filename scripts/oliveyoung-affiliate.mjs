import { escapeHtmlAttr } from '../../app-kit/packages/core/src/seoEngine.ts';

/**
 * Validates that an image URL belongs strictly to an official Olive Young CDN host
 * (populated only from approved Rakuten Advertising / Involve Asia DataFeeds).
 * Returns '' if empty or not on the allowlist -> zero unauthorized hotlinks or AI fakes.
 */
export function validateOfficialImageUrl(url, allowedHosts = []) {
  const raw = String(url || '').trim();
  if (!raw) return '';
  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== 'https:') return '';
    const host = parsed.hostname.toLowerCase();
    const ok = allowedHosts.some((h) => host === String(h).toLowerCase());
    return ok ? parsed.toString() : '';
  } catch {
    return '';
  }
}

/**
 * Resolves the outbound link for an Olive Young product pick across all 3 official
 * affiliate programs (Rakuten Advertising, Involve Asia, O.Y. Creators) with automatic
 * FTC / 공정위 sponsorship flagging (`rel="sponsored noopener noreferrer"`).
 */
export function resolveOliveYoungLink(pick, affiliateConfig = {}, lang = 'ko') {
  const mode = String(affiliateConfig.mode || 'none').toLowerCase();
  const globalDest = String(pick.officialGlobalUrl || '').trim();
  const krDest = String(pick.officialKrUrl || globalDest).trim();
  const defaultDest = lang === 'ko' ? krDest || globalDest : globalDest || krDest;

  // 1. Per-product direct affiliate deep link (e.g. from DataFeed import or O.Y. Creators)
  const customAff = String(pick.customAffiliateUrl || '').trim();
  if (customAff && /^https:\/\//i.test(customAff)) {
    return {
      href: customAff,
      isSponsored: true,
      rel: 'sponsored noopener noreferrer',
      network: 'direct',
    };
  }

  // 2. Rakuten Advertising Deep Link wrapper (Olive Young Global / US)
  if (mode === 'rakuten') {
    const pubId = String(affiliateConfig.rakuten?.publisherId || '').trim();
    const mid = String(affiliateConfig.rakuten?.merchantId || '50275').trim();
    const u1 = String(affiliateConfig.rakuten?.u1 || 'fb-oy-guide').trim();
    if (pubId && mid && globalDest) {
      const qs = new URLSearchParams({
        id: pubId,
        mid,
        murl: globalDest,
        u1: `${u1}-${pick.id}`,
      });
      return {
        href: `https://click.linksynergy.com/deeplink?${qs.toString()}`,
        isSponsored: true,
        rel: 'sponsored noopener noreferrer',
        network: 'rakuten',
      };
    }
  }

  // 3. Involve Asia Deep Link wrapper (Global / SEA)
  if (mode === 'involve_asia') {
    const affId = String(affiliateConfig.involveAsia?.affiliateId || '').trim();
    const offerId = String(affiliateConfig.involveAsia?.offerId || '').trim();
    const affSub = String(affiliateConfig.involveAsia?.affSub || 'fb-oy-guide').trim();
    if (affId && offerId && globalDest) {
      const qs = new URLSearchParams({
        offer_id: offerId,
        aff_id: affId,
        url: globalDest,
        aff_sub: `${affSub}-${pick.id}`,
      });
      return {
        href: `https://invol.co/aff_m?${qs.toString()}`,
        isSponsored: true,
        rel: 'sponsored noopener noreferrer',
        network: 'involve_asia',
      };
    }
  }

  // 4. Olive Young Global O.Y. Creators referral parameter
  if (mode === 'oy_creators') {
    const refCode = String(affiliateConfig.oyCreators?.refCode || '').trim();
    if (refCode && globalDest) {
      const u = new URL(globalDest);
      u.searchParams.set('utm_source', 'oy_creators');
      u.searchParams.set('utm_medium', 'affiliate');
      u.searchParams.set('utm_campaign', refCode);
      return {
        href: u.toString(),
        isSponsored: true,
        rel: 'sponsored noopener noreferrer',
        network: 'oy_creators',
      };
    }
  }

  // 5. Neutral official store fallback (pre-approval default — zero broken affiliate redirects)
  return {
    href: defaultDest,
    isSponsored: false,
    rel: 'noopener noreferrer',
    network: 'official',
  };
}

function fmtNum(n) {
  return Number(n || 0).toLocaleString('en-US');
}

/**
 * Renders the v3 Olive Young Curated Picks Catalog with:
 * - Compact 1-line category filter (`전체 / 스킨케어 / 선케어 / 클렌징·팩 / 립`)
 * - Live Tax-Free Bag summation wired directly to `[data-tool="tax"]`
 * - Official CDN thumbnail slot (renders `<img>` ONLY when verified official feed URL exists)
 * - Automatic FTC / 공정위 disclosure banner ONLY when active sponsored links exist
 */
export function renderOliveYoungCatalogHtml(data, lang = 'ko') {
  const isKo = lang === 'ko';
  const cfg = data.affiliateConfig || {};
  const allowedHosts = cfg.allowedImageHosts || [];
  const picks = Array.isArray(data.picks) ? data.picks : [];

  const resolved = picks.map((p) => ({
    pick: p,
    link: resolveOliveYoungLink(p, cfg, lang),
    imgUrl: validateOfficialImageUrl(p.officialFeedImageUrl, allowedHosts),
  }));

  const hasSponsored = resolved.some((r) => r.link.isSponsored);

  const disclosureHtml = hasSponsored
    ? `<p class="oy-disclosure">${
        isKo
          ? '제휴 안내: 아래 공식 올리브영 링크를 통해 구매 시 후르츠 바스켓에 소정의 제휴 수수료가 지급될 수 있으며, 구매 가격에는 추가 비용이 발생하지 않습니다.'
          : 'Affiliate Disclosure: Some Olive Young Global links below are affiliate links — we may earn a small commission at no extra cost to you if you purchase through them.'
      }</p>`
    : `<p class="oy-disclosure">${
        isKo
          ? '안내: 매장·올영세일·기획 구성에 따라 실제 판매가가 달라질 수 있습니다. 아래 버튼을 누르면 우측 즉시환급(Tax-Free) 계산기에 금액이 자동 합산됩니다.'
          : 'Note: In-store Special Set prices vary by quarterly sale. Tap “+ Add to Tax-Free Bag” on any item below to auto-sum your instant VAT refund in the calculator.'
      }</p>`;

  const filterCats = isKo
    ? [
        { k: 'all', l: '전체 6종' },
        { k: 'skincare', l: '스킨케어' },
        { k: 'suncare', l: '선케어' },
        { k: 'cleansing', l: '클렌징·팩' },
        { k: 'lip', l: '립·색조' },
      ]
    : [
        { k: 'all', l: 'All 6 Sets' },
        { k: 'skincare', l: 'Skincare' },
        { k: 'suncare', l: 'Sunscreen' },
        { k: 'cleansing', l: 'Cleansing & Masks' },
        { k: 'lip', l: 'Lip Tint' },
      ];

  const cardsHtml = resolved
    .map(({ pick, link, imgUrl }) => {
      const brand = isKo ? pick.brandKo : pick.brandEn;
      const name = isKo ? pick.nameKo : pick.nameEn;
      const catTag = isKo ? pick.catLabelKo : pick.catLabelEn;
      const setBonus = isKo ? pick.setBonusKo : pick.setBonusEn;
      const why = isKo ? pick.whyKo : pick.whyEn;
      const savings = isKo ? pick.savingsKo : pick.savingsEn;
      const ctaLabel = isKo
        ? link.isSponsored
          ? '올리브영 글로벌 최저가 →'
          : '올리브영 공식 검색 →'
        : 'Check on Olive Young Global →';

      const mediaHtml = imgUrl
        ? `<div class="oy-thumb"><img src="${escapeHtmlAttr(imgUrl)}" alt="${escapeHtmlAttr(`${brand} ${name}`)}" width="84" height="84" loading="lazy" decoding="async" /><span class="oy-thumb-rank">${escapeHtmlAttr(pick.rank)}</span></div>`
        : `<div class="rank-num" aria-hidden="true">${escapeHtmlAttr(pick.rank)}</div>`;

      return `
      <article class="oy-card" data-oy-card data-oy-cat="${escapeHtmlAttr(pick.category)}" data-oy-id="${escapeHtmlAttr(pick.id)}" data-oy-price="${Number(pick.priceKrw)}">
        ${mediaHtml}
        <div class="oy-card-body">
          <div class="oy-card-top">
            <span class="olive-tag">${escapeHtmlAttr(catTag)}</span>
            <span class="oy-brand">${escapeHtmlAttr(brand)}</span>
            <span class="oy-price">₩${fmtNum(pick.priceKrw)}<span class="oy-price-usd"> · ~$${Number(pick.priceUsd)}</span></span>
          </div>
          <h3 class="oy-title">${escapeHtmlAttr(name)}</h3>
          <p class="oy-why">${escapeHtmlAttr(why)}</p>
          <div class="oy-facts">
            <span class="oy-fact"><strong>${isKo ? '기획 구성' : 'Set Box'}</strong> ${escapeHtmlAttr(setBonus)}</span>
            <span class="oy-fact"><strong>${isKo ? '가성비' : 'Value'}</strong> ${escapeHtmlAttr(savings)}</span>
          </div>
          <div class="oy-actions">
            <button type="button" class="oy-bag-btn" data-oy-toggle="${escapeHtmlAttr(pick.id)}" aria-pressed="false">${
              isKo ? '+ 택스프리 장바구니 담기' : '+ Add to Tax-Free Bag'
            }</button>
            <a class="oy-shop-link" href="${escapeHtmlAttr(link.href)}" target="_blank" rel="${escapeHtmlAttr(link.rel)}">${escapeHtmlAttr(ctaLabel)}</a>
          </div>
        </div>
      </article>`;
    })
    .join('\n');

  return `
    <div class="oy-catalog" data-oy-catalog>
      ${disclosureHtml}
      <div class="oy-toolbar">
        <div class="oy-filters" role="group" aria-label="${isKo ? '카테고리 필터' : 'Category filter'}">
          ${filterCats
            .map(
              (c, idx) =>
                `<button type="button" class="f-btn${idx === 0 ? ' is-on' : ''}" data-oy-filter="${escapeHtmlAttr(c.k)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${escapeHtmlAttr(c.l)}</button>`,
            )
            .join('')}
        </div>
        <div class="oy-bag-bar" data-oy-bag-bar>
          <span class="oy-bag-stat">${
            isKo
              ? '담은 기획세트 <strong data-oy-bag-count>0</strong>개 · <strong data-oy-bag-total>₩0</strong>'
              : 'Bag <strong data-oy-bag-count>0</strong> items · <strong data-oy-bag-total>₩0</strong>'
          }</span>
          <button type="button" class="oy-bag-reset" data-oy-bag-reset hidden>${isKo ? '초기화' : 'Clear'}</button>
        </div>
      </div>
      <div class="oy-list">
        ${cardsHtml}
      </div>
    </div>
  `;
}
