import { site, journeyMeta, waitlistImage } from './content.mjs';
import { icon } from './icons.mjs';

// --- small helpers ---------------------------------------------------------
const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escAttr = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const pad2 = (n) => (n < 10 ? '0' + n : String(n));

const fullBase = site.baseUrl + site.basePath; // e.g. https://host/frontend-website/
const urlFor = (lang) => (lang === 'en' ? fullBase : fullBase + lang + '/');
const fullAddress = `${site.street}, ${site.postalCode} ${site.city}`;

// --- structured data (JSON-LD) --------------------------------------------
// Only facts we actually have: name, address, geo, opening year. Phone, email,
// hours, prices and social profiles are added once they exist.
function jsonLd(t) {
  const business = {
    '@context': 'https://schema.org',
    '@type': ['HealthClub', 'SportsActivityLocation'],
    '@id': fullBase + '#business',
    name: site.brand,
    description: t.seoDescription,
    url: urlFor(t.lang),
    image: fullBase + 'assets/img/og-image.svg',
    logo: fullBase + 'assets/img/favicon.svg',
    foundingDate: site.openingYear,
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.street,
      postalCode: site.postalCode,
      addressLocality: site.city,
      addressRegion: site.region,
      addressCountry: site.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.latitude, longitude: site.longitude },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${site.latitude},${site.longitude}`,
    areaServed: { '@type': 'City', name: site.city },
    knowsLanguage: ['sl', 'en'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: t.loopTitle,
      itemListElement: t.loop.map((l) => ({ '@type': 'OfferCatalog', name: l.title })),
    },
  };

  const webpage = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': urlFor(t.lang) + '#webpage',
    url: urlFor(t.lang),
    name: t.seoTitle,
    description: t.seoDescription,
    inLanguage: t.lang,
    isPartOf: { '@type': 'WebSite', '@id': fullBase + '#website', name: site.brand, url: fullBase },
    about: { '@id': fullBase + '#business' },
    primaryImageOfPage: fullBase + 'assets/img/og-image.svg',
  };

  const faq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: t.lang,
    mainEntity: t.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return [business, webpage, faq]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n');
}

// --- section builders ------------------------------------------------------
function nav(t, p, langSwitch) {
  const link = (href, label) => `<a href="${href}">${esc(label)}</a>`;
  return `
  <nav class="nav" aria-label="${escAttr(site.brand)}">
    <a class="nav__brand" href="#top" aria-label="${escAttr(site.brand)}">
      <img class="nav__logo" src="${p}assets/img/logo.svg" alt="${escAttr(site.brand)}" width="160" height="24">
      <img class="nav__logo nav__logo--mark" src="${p}assets/img/logo-mark.svg" alt="${escAttr(site.brand)}" width="27" height="24">
    </a>
    <div class="nav__links">
      ${link('#fitness', t.navFitness)}
      ${link('#pilates', t.navPilates)}
      ${link('#physio', t.navPhysio)}
      ${link('#start', t.navStart)}
      ${link('#contacts', t.navContacts)}
    </div>
    <div class="nav__actions">
      <div class="langtoggle" role="group" aria-label="Language">
        <a class="langtoggle__btn ${t.lang === 'sl' ? 'is-active' : ''}" href="${langSwitch.sl}" hreflang="sl"${t.lang === 'sl' ? ' aria-current="true"' : ''}>SL</a>
        <a class="langtoggle__btn ${t.lang === 'en' ? 'is-active' : ''}" href="${langSwitch.en}" hreflang="en"${t.lang === 'en' ? ' aria-current="true"' : ''}>EN</a>
      </div>
      <a class="btn btn--primary nav__book" href="#waitlist">${esc(t.waitlistCta)}</a>
    </div>
  </nav>`;
}

function hero(t) {
  return `
  <header class="hero" id="top">
    <span class="badge">${esc(t.heroBadge)}</span>
    <h1 class="hero__title">${esc(t.heroTitle)}</h1>
    <p class="hero__body">${esc(t.heroBody)}</p>
    <div class="hero__cta">
      <a class="btn btn--primary" href="#waitlist">${esc(t.waitlistCta)}</a>
      <a class="btn btn--ghost" href="#fitness">${esc(t.navFitness)}</a>
      <a class="btn btn--ghost" href="#pilates">${esc(t.navPilates)}</a>
      <a class="btn btn--ghost" href="#physio">${esc(t.navPhysio)}</a>
    </div>
    <div class="hero__scroll" aria-hidden="true">
      <span>${esc(t.scroll)}</span>
      <span class="hero__scrollline"></span>
    </div>
  </header>`;
}

function journeys(t, p) {
  return t.journeys
    .map((j, ji) => {
      const total = j.steps.length;
      const ready = journeyMeta.ready?.[ji] ?? total;
      const slides = j.steps
        .map((s, si) => {
          const video = journeyMeta.videos[ji][si];
          const image = journeyMeta.images?.[ji]?.[si];
          const soon = si >= ready;
          const media = video
            ? `<video class="slide__media" src="${p}assets/${video}" poster="${p}assets/img/poster.svg" autoplay muted loop playsinline preload="metadata" aria-hidden="true"></video>`
            : image
              ? `<img class="slide__media${soon ? ' slide__media--soon' : ''}" src="${escAttr(image)}" alt="" loading="lazy" decoding="async">`
              : `<div class="slide__ph" role="img" aria-label="${escAttr(s.hint)}"><span class="slide__ph-label">${esc(s.hint)}</span></div>`;
          return `
          <article class="slide" data-index="${si}" aria-roledescription="slide" aria-label="${escAttr(t.stepWord + ' ' + (si + 1) + ' ' + t.of + ' ' + total + ': ' + s.title)}">
            ${media}
            <div class="slide__scrim" aria-hidden="true"></div>${soon ? `
            <div class="slide__soonwrap"><span class="slide__soon">${esc(t.comingSoon)}</span></div>` : ''}
            <div class="slide__caption">
              <span class="slide__kicker">${esc(t.stepWord)} ${pad2(si + 1)}</span>
              <h3 class="slide__title">${esc(s.title)}</h3>
              <p class="slide__body">${esc(s.body)}</p>
            </div>
          </article>`;
        })
        .join('');

      const dots = j.steps
        .map((s, si) => {
          const name = journeyMeta.icons[ji][si];
          const soon = si >= ready;
          return `<button class="dot${si === 0 ? ' is-active' : ''}${soon ? ' dot--soon' : ''}" type="button" data-goto="${si}"${soon ? ` data-soon="${escAttr(t.comingSoonShort)}"` : ''} aria-label="${escAttr(s.title + (soon ? ' — ' + t.comingSoon : ''))}">${icon(name, { cls: 'dot__icon' })}</button>`;
        })
        .join('');

      return `
    <section class="journey" id="${j.id}" data-journey="${ji}" aria-label="${escAttr(j.label)}">
      <div class="journey__rail" data-rail tabindex="0">
        ${slides}
      </div>
      <div class="journey__bar">
        <h2 class="journey__title">${esc(j.label)}</h2>
        <span class="journey__counter" data-counter>${pad2(1)} / ${pad2(total)}</span>
      </div>
      <div class="journey__timeline" aria-hidden="true">
        <div class="journey__track" data-track>
          <div class="journey__line"></div>
          ${dots}
        </div>
      </div>
      <p class="journey__hint">${esc(t.stepHint)}</p>
    </section>`;
    })
    .join('');
}

function loop(t) {
  const cards = t.loop
    .map((l, i) => `<div class="card"><span class="card__num">${pad2(i + 1)}</span><h3>${esc(l.title)}</h3><p>${esc(l.body)}</p></div>`)
    .join('');
  return `
  <section class="section loop" aria-labelledby="loop-title">
    <div class="section__inner">
      <div class="section__head">
        <span class="kicker">${esc(t.loopKicker)}</span>
        <h2 id="loop-title">${esc(t.loopTitle)}</h2>
      </div>
      <div class="grid grid--3">${cards}</div>
    </div>
  </section>`;
}

function start(t) {
  const steps = t.start
    .map(
      (s, i) => `
        <li class="path__step">
          <span class="path__num">${i + 1}</span>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.body)}</p>
        </li>`
    )
    .join('');
  return `
  <section class="section" id="start" aria-labelledby="start-title">
    <div class="section__inner">
      <div class="section__head">
        <span class="kicker">${esc(t.startKicker)}</span>
        <h2 id="start-title">${esc(t.startTitle)}</h2>
        <p class="section__lead">${esc(t.startBody)}</p>
      </div>
      <ol class="path">${steps}
      </ol>
    </div>
  </section>`;
}

function membership(t) {
  const perks = t.memberPerks
    .map((m) => `<li>${icon('check', { cls: 'member__check' })}<span>${esc(m)}</span></li>`)
    .join('');
  return `
  <section class="section section--tight" id="membership" aria-labelledby="member-title">
    <div class="section__inner">
      <div class="member">
        <div class="member__intro">
          <span class="kicker kicker--light">${esc(t.memberKicker)}</span>
          <h2 id="member-title">${esc(t.memberTitle)}</h2>
          <p>${esc(t.memberBody)}</p>
          <a class="btn btn--primary" href="#waitlist">${esc(t.waitlistCta)}</a>
        </div>
        <ul class="member__perks">${perks}</ul>
      </div>
    </div>
  </section>`;
}

// Shared form chrome. Each form posts to a Brevo hosted form (see app.js).
function formMessages(t, kind) {
  const f = t.form;
  const done = kind === 'waitlist'
    ? { title: f.waitDoneTitle, body: f.waitDoneBody }
    : { title: f.contactDoneTitle, body: f.contactDoneBody };
  return {
    attrs: `data-msg-sending="${escAttr(f.sending)}" data-msg-required="${escAttr(f.errRequired)}" data-msg-email="${escAttr(f.errEmail)}" data-msg-consent="${escAttr(f.errConsent)}" data-msg-send="${escAttr(f.errSend)}" data-msg-setup="${escAttr(f.errSetup)}" data-msg-duplicate="${escAttr(kind === 'waitlist' ? f.errDuplicateWait : f.errDuplicateContact)}" data-msg-wait="${escAttr(f.errWait)}" data-msg-limit="${escAttr(f.errLimit)}"`,
    done: `
          <div class="form__done" data-form-done hidden tabindex="-1">
            ${icon('check', { cls: 'form__done-icon' })}
            <h3>${esc(done.title)}</h3>
            <p>${esc(done.body)}</p>
          </div>`,
  };
}

function waitlist(t) {
  const f = t.form;
  const m = formMessages(t, 'waitlist');
  const interests = f.interestOptions
    .map(
      (o) => `
              <label class="chip"><input type="checkbox" name="interest" value="${escAttr(o.value)}"><span>${esc(o.label)}</span></label>`
    )
    .join('');
  return `
  <section class="section" id="waitlist" aria-labelledby="wait-title">
    <div class="section__inner waitlist">
      <div class="waitlist__media">
        <img src="${escAttr(waitlistImage)}" alt="${escAttr(t.waitImageAlt)}" loading="lazy" decoding="async">
      </div>
      <div class="waitlist__panel">
        <span class="kicker">${esc(t.waitKicker)}</span>
        <h2 id="wait-title">${esc(t.waitTitle)}</h2>
        <p class="section__lead">${esc(t.waitBody)}</p>
        <form class="form" data-brevo-form="waitlist" data-action="${escAttr(site.brevo.waitlistFormUrl)}" data-locale="${t.lang}" novalidate ${m.attrs}>
          <div class="form__row">
            <div class="field">
              <label for="wl-name">${esc(f.name)}</label>
              <input id="wl-name" name="FIRSTNAME" type="text" autocomplete="given-name" required>
            </div>
            <div class="field">
              <label for="wl-email">${esc(f.email)}</label>
              <input id="wl-email" name="EMAIL" type="email" autocomplete="email" inputmode="email" required>
            </div>
          </div>
          <fieldset class="field field--group">
            <legend>${esc(f.interests)}</legend>
            <div class="chips">${interests}
            </div>
          </fieldset>
          <label class="consent"><input type="checkbox" name="OPT_IN" value="1" required><span>${esc(f.waitConsent)}</span></label>
          <input class="form__hp" type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true">
          <p class="form__status" data-form-status role="status" aria-live="polite"></p>
          <button class="btn btn--primary form__submit" type="submit">${esc(f.waitSubmit)}</button>
        </form>${m.done}
      </div>
    </div>
  </section>`;
}

function faq(t) {
  const items = t.faq
    .map(
      (f, i) => `
      <details class="faq__item"${i === 0 ? ' open' : ''}>
        <summary><span>${esc(f.q)}</span><span class="faq__mark" aria-hidden="true"></span></summary>
        <p>${esc(f.a)}</p>
      </details>`
    )
    .join('');
  return `
  <section class="section faq" id="faq" aria-labelledby="faq-title">
    <div class="section__inner section__inner--narrow">
      <div class="section__head">
        <span class="kicker">${esc(t.faqKicker)}</span>
        <h2 id="faq-title">${esc(t.faqTitle)}</h2>
      </div>
      <div class="faq__list">${items}</div>
    </div>
  </section>`;
}

function contact(t) {
  const f = t.form;
  const m = formMessages(t, 'contact');
  const mapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.brand + ', ' + fullAddress)}`;
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(fullAddress)}&z=16&hl=${t.lang}&output=embed`;
  return `
  <section class="section" id="contacts" aria-labelledby="contact-title">
    <div class="section__inner contact">
      <div class="contact__card">
        <div class="section__head">
          <span class="kicker kicker--light">${esc(t.contactKicker)}</span>
          <h2 id="contact-title">${esc(t.contactTitle)}</h2>
        </div>
        <address class="contact__details">
          <p class="contact__label">${esc(t.addressLabel)}</p>
          <p>${esc(site.street)}<br>${esc(site.postalCode)} ${esc(site.city)} (${esc(site.district)})</p>
          <a class="contact__directions" href="${escAttr(mapsHref)}" target="_blank" rel="noopener">${esc(t.directions)} ${icon('arrow', { cls: 'contact__arrow' })}</a>
        </address>
        <div class="contact__write">
          <p class="contact__label">${esc(t.writeLabel)}</p>
          <form class="form form--dark" data-brevo-form="contact" data-action="${escAttr(site.brevo.contactFormUrl)}" data-locale="${t.lang}" novalidate ${m.attrs}>
            <div class="form__row">
              <div class="field">
                <label for="ct-name">${esc(f.name)}</label>
                <input id="ct-name" name="FIRSTNAME" type="text" autocomplete="given-name" required>
              </div>
              <div class="field">
                <label for="ct-email">${esc(f.email)}</label>
                <input id="ct-email" name="EMAIL" type="email" autocomplete="email" inputmode="email" required>
              </div>
            </div>
            <div class="field">
              <label for="ct-message">${esc(f.message)}</label>
              <textarea id="ct-message" name="MESSAGE" rows="4" maxlength="2000" required></textarea>
            </div>
            <label class="consent"><input type="checkbox" name="CONSENT" value="1" required><span>${esc(f.contactConsent)}</span></label>
            <input class="form__hp" type="text" name="email_address_check" value="" tabindex="-1" autocomplete="off" aria-hidden="true">
            <p class="form__status" data-form-status role="status" aria-live="polite"></p>
            <button class="btn btn--primary form__submit" type="submit">${esc(f.contactSubmit)}</button>
          </form>${m.done}
        </div>
      </div>
      <div class="contact__map">
        <iframe src="${escAttr(mapEmbed)}" title="${escAttr(t.mapTitle)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </div>
  </section>`;
}

function footer(t, p) {
  return `
  <footer class="footer">
    <div class="footer__inner">
      <span class="footer__brand"><img class="footer__logo" src="${p}assets/img/logo.svg" alt="${escAttr(site.brand)}" width="134" height="20"><span class="footer__tag">${esc(site.tagline[t.lang])}</span></span>
      <nav class="footer__links" aria-label="${escAttr(site.brand)}">
        <a href="#fitness">${esc(t.navFitness)}</a>
        <a href="#pilates">${esc(t.navPilates)}</a>
        <a href="#physio">${esc(t.navPhysio)}</a>
        <a href="#contacts">${esc(t.navContacts)}</a>
      </nav>
      <span>© ${site.copyrightYear} ${esc(site.brand)}, ${esc(site.city)}</span>
    </div>
  </footer>`;
}

// --- full page -------------------------------------------------------------
export function page(t, p) {
  const canonical = urlFor(t.lang);
  const langSwitch = { en: t.lang === 'en' ? '#top' : '../', sl: t.lang === 'sl' ? '#top' : 'sl/' };
  const ogImage = fullBase + 'assets/img/og-image.svg';

  return `<!DOCTYPE html>
<html lang="${t.lang}" dir="${t.dir}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.seoTitle)}</title>
<meta name="description" content="${escAttr(t.seoDescription)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${urlFor('en')}">
<link rel="alternate" hreflang="sl" href="${urlFor('sl')}">
<link rel="alternate" hreflang="x-default" href="${urlFor('sl')}">
<meta name="theme-color" content="#2F3A2A">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta name="author" content="${escAttr(site.brand)}">
<meta name="geo.region" content="SI">
<meta name="geo.placename" content="${escAttr(site.city)}">
<meta name="geo.position" content="${site.latitude};${site.longitude}">

<meta property="og:type" content="website">
<meta property="og:site_name" content="${escAttr(site.brand)}">
<meta property="og:locale" content="${t.lang === 'sl' ? 'sl_SI' : 'en_GB'}">
<meta property="og:locale:alternate" content="${t.lang === 'sl' ? 'en_GB' : 'sl_SI'}">
<meta property="og:title" content="${escAttr(t.seoTitle)}">
<meta property="og:description" content="${escAttr(t.seoDescription)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:alt" content="${escAttr(t.ogImageAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escAttr(t.seoTitle)}">
<meta name="twitter:description" content="${escAttr(t.seoDescription)}">
<meta name="twitter:image" content="${ogImage}">

<link rel="icon" href="${p}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${p}assets/img/favicon.svg">
<link rel="manifest" href="${p}site.webmanifest">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Geist:wght@300;400;500;600&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700&family=Geist:wght@300;400;500;600&display=swap">
<link rel="stylesheet" href="${p}assets/css/styles.css">
${jsonLd(t)}
</head>
<body>
<a class="skip" href="#main">${esc(t.skipToContent)}</a>
${nav(t, p, langSwitch)}
<main id="main">
${hero(t)}
${journeys(t, p)}
<div class="snap-rest">
${loop(t)}
${start(t)}
${membership(t)}
${waitlist(t)}
${faq(t)}
${contact(t)}
</div>
</main>
${footer(t, p)}
<script src="${p}assets/js/app.js" defer></script>
</body>
</html>
`;
}
