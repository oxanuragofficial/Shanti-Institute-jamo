# SEO guide: Shanti Institute Technical Degree College, Jamo

Production site: https://sitdcjamo.vercel.app/ . No ranking or indexing can be guaranteed.

## 1. Technical implementation
- Every page is pre-rendered to its own HTML file at build time (`scripts/prerender.mjs`), then React hydrates it. Crawlers get full text without running JavaScript.
- Clean URLs through Vercel `cleanUrls`; trailing slashes redirect. Unknown URLs return a real 404 (`public/404.html`, noindex).
- Metadata lives in one file, `src/data/seo.js`: title, description, canonical, robots, Open Graph, Twitter card.
- Share image: `public/og-image.jpg` (1200x630).
- Breadcrumbs, internal links (footer lists every course), one H1 per page, image alt text.
- `npm run build && npm test` checks titles, descriptions, canonicals, JSON-LD, sitemap, robots, internal links and alt text.

## 2. Target searches
| Group | Phrases | Where covered |
|---|---|---|
| Name | Shanti Institute Jamo; Shanti Institute Technical Degree College (Jamo); Shanti Institute Bihar; SITDC Jamo | Home title and H1, footer, structured data |
| Local | Technical / computer institute Jamo; computer education Jamo | About, Courses, Contact pages |
| Courses | Shanti Institute courses; ADCA / DCA / Tally course in Jamo | Courses page and course pages |
| Admission | Shanti Institute admission | Home "How to join", Contact page |

- **Spelling mistakes** (Instute, Institue, collage, Jamoo, Jammo): deliberately not written into pages. Google normally corrects these when the correct entity is clear.
- **"Degree college in Jamo", "Shanti College", "Shanti Technical Degree College", "SITD Jamo"**: not forced. Do not present the institute as a degree-awarding college unless it can show that status.

## 3. Metadata
Home title: `Shanti Institute Technical Degree College, Jamo | Official Website`. Each other page has its own title and description; edit them in `src/data/seo.js`.

## 4. Structured data (JSON-LD)
`EducationalOrganization` (with `PostalAddress` and parent `Organization`), `WebSite`, `WebPage`/`AboutPage`/`CollectionPage`/`ContactPage`, `BreadcrumbList`.
Not used: `CollegeOrUniversity`, ratings, reviews, accreditation, affiliation, placement, opening hours, coordinates.
After deploying, check the home page in https://validator.schema.org/ and https://search.google.com/test/rich-results .

### Site name in Google results
Google picks the name shown above a result itself; markup is a signal, not a command. This site supplies these, kept consistent on every page:
- `WebSite` name **Shanti Institute Jamo**, alternate names "Shanti Institute Technical Degree College, Jamo" and "SITDC Jamo", `publisher` pointing at the organization.
- `og:site_name` **Shanti Institute Jamo**.
- `EducationalOrganization` name stays **Shanti Institute Technical Degree College, Jamo**.
- The names live in `src/data/site.js` (`siteName`, `name`, `siteAlternateNames`); `npm test` checks them in the built HTML.

**After deploying the change**
1. Open Google Search Console and inspect `https://sitdcjamo.vercel.app/`.
2. Click **Test live URL**, then **View tested page → HTML** and confirm `og:site_name` and the `WebSite` JSON-LD show "Shanti Institute Jamo".
3. Click **Request indexing**.
4. Wait for Google to recrawl. This can take days or weeks, and a request does not guarantee a change. The site name has only been fixed once Google actually displays it.

## 5. Sitemap and robots
Generated into `dist/` on every build. `robots.txt` allows everything and points to `/sitemap.xml`. The sitemap lists indexable canonical URLs only.
`/placement` and `/placement-terms` are `noindex` and left out until the institute confirms written terms; then set `confirmed: true` in `src/data/placement.js`.

## 6. Google Search Console
1. Open https://search.google.com/search-console and choose **Add property → URL prefix** (a Domain property needs DNS access, which a vercel.app address does not give). Enter `https://sitdcjamo.vercel.app/`.
2. Choose the **HTML tag** verification method. Copy only the `content` value into `googleSiteVerification` in `src/data/site.js`, commit, push, wait for Vercel to finish, then click **Verify**. Keep the value in place afterwards.
3. Open **Sitemaps**, enter `sitemap.xml`, submit.
4. Paste `https://sitdcjamo.vercel.app/` into **URL inspection**, then **Request indexing**.
5. Repeat for `/courses`, `/courses/adca`, `/courses/dca`, `/courses/tally`, `/courses/safety-officer`, `/about`, `/contact`. There is a daily limit.
6. Check **Indexing → Pages** weekly for the first month.
7. Check **Performance → Search results** for queries, impressions, clicks, CTR and average position.
8. For errors, inspect the URL, read the reason, fix, and use **Validate fix**. Expected and harmless: placement pages "Excluded by noindex"; redirected old achievement URLs.

## 7. Local SEO (Google Business Profile)
- A Maps listing already appears to exist (link in `src/data/site.js`). Claim or manage that one at https://business.google.com ; do not create a duplicate.
- Use the exact name used on the signboard, and the same address and phone number as the website. Do not add keywords to the name.
- Set the website to https://sitdcjamo.vercel.app/ , pick the category that truthfully fits (for example "Computer training school"), add real hours and real photos.
- Ask real students for honest reviews, without rewards, and reply to them.
- Ask https://www.shanti-institute.com/ to link to this website from its Jamo branch entry. Add the link to the institute's own social profiles.

## 8. Deployment
Vercel builds on every push to `main`: build `npm run build`, output `dist`, Node 22 or newer recommended. Pushing another branch creates a preview deployment. Test the preview before merging: home, a course page refresh, an unknown URL (404), `/robots.txt`, `/sitemap.xml`, WhatsApp buttons.
If you set `VITE_ENQUIRY_ENDPOINT` to a service other than Formspree, add its origin to `connect-src` in `vercel.json`.

## 9. Information required from the institute
**Highest priority**
- Placement: written proof and terms for "100% placement guarantee" and "100+ students placed". These still appear on the home, About and Safety Officer pages, the placement pages and banner images 12 / 11.
- Legal status: registration, any government approval or university affiliation, and the basis for "Degree College" in the name. The logo and name are used as supplied.

**Courses**
- Confirmed syllabus for Safety Officer, Store Keeper, Typing, Time Keeper, AutoCAD, Computer Operator (labelled "general outline" until `syllabusConfirmed: false` is removed).
- Duration for Safety Officer, Store Keeper, Typing, Time Keeper, AutoCAD.
- Fees, batch timing, eligibility, certificate issuer for each course.
- Whether ADCA/DCA still teach "Windows XP and Vista" and PageMaker. Descriptive text (audience, skills, uses) should be reviewed for every course.

**People and facilities**
- Faculty qualifications, subjects, experience. Confirm each portrait is a true likeness and published with consent.
- Facilities that really exist at Jamo; "One Computer One Student" and faculty claims come from the network website.

**Contact and local**
- WhatsApp active on both numbers; preferred published email; opening hours.
- District (site says Siwan, as on the logo) and PIN 841413; correct Maps listing and map pin.
- Current Google rating and count (site shows 4.8 from 23).
- Whether "SITDC Jamo" is a name the institute uses.

**Achievements**
- Real certificates, student projects, and a title, date and description for events.

## 10. Maintenance
Monthly: review Search Console, update the rating, add real photos with descriptive file names. After any content change run `npm run build && npm test`. Add a new page to `src/data/seo.js` so it is pre-rendered and listed. Update dependencies and run `npm audit` quarterly.
