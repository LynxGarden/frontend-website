# Delta Studio — launch TODO

Edit `src/content.mjs`, then run `node build.mjs` to regenerate the HTML.

## 1. Connect the forms
- [x] **Brevo** — waitlist and contact forms connected (`site.brevo`, see
      `docs/brevo-setup.md`). Still to do: a Brevo automation that emails you
      when someone is added to `Sporočila s spletne strani`.

## 2. Missing business data (left off the site on purpose)
The reference page still has placeholders for these, so they are not shown.
When you have them, add them to `site` in `src/content.mjs`, show them in the
contact section (`contact()` in `src/template.mjs`) and add them to the
`LocalBusiness` structured data (`jsonLd()` in the same file).

- [ ] Opening hours (weekdays / weekends)
- [ ] Email address and phone number
- [ ] Instagram profile (becomes `sameAs` in structured data)
- [ ] Prices — the membership section says they are announced before presale
- [ ] FAQ: "Do I need a referral for physiotherapy?" — removed until there is an answer
- [ ] **Privacy policy** — required for the waitlist/contact forms (GDPR). Add
      the page and link it from both consent checkboxes and the footer.
- [ ] Team and member testimonials — sections were removed until there is real content

## 3. Media
- [ ] Carousel steps 2–5 and the waitlist photo are free Unsplash stand-ins
      (`JOURNEY_IMAGES`, `waitlistImage`). Replace them with the studio's own
      photos/videos and raise `JOURNEY_UNLOCKED` as steps get real content.
- [ ] Logo — `assets/img/logo.svg` / `logo-mark.svg` come from the Delta Studio
      reference page, recoloured to the site's forest green. Add a 180×180 PNG
      apple-touch-icon for iOS home screens.
- [ ] Open Graph image — export a raster 1200×630 PNG/JPG (most social
      scrapers ignore SVG) and update `ogImage` in `src/template.mjs`.
- [ ] Video poster — `assets/img/poster.svg` is a flat gradient; export a first
      frame of the video as JPG.
- [ ] `assets/media/lynx-warmup.mp4` (~20 MB) is no longer used and can be deleted.

## 4. Domain & SEO
- [ ] Custom domain: set `site.baseUrl` / `site.basePath` (canonical URLs,
      sitemap, robots) and add a `CNAME` file.
- [ ] Google Search Console + submit `sitemap.xml`.
- [ ] Google Business Profile for Mašera-Spasićeva ulica 8.
- [ ] Cookie notice if you add analytics. (The embedded Google Map also sets
      Google cookies — mention it in the privacy policy.)
- [ ] Mobile menu — nav links are hidden below 900px.
