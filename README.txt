JOHN VINCENT RODA - PORTFOLIO
Live: https://roda-portfolio.rodajohnvincent35.workers.dev/ (main address)
Mirror: https://jayveeroda.github.io/roda-portfolio/ (GitHub Pages; canonical tags point to the main address)

FILES
-----
index.html          Home page (hero, capabilities, featured work, about, experience)
all-projects.html   Full project list (link to it as "all-projects") with category filters
style.css           All styles
script.js           Mobile nav, scroll reveal, active nav, back-to-top, project filters
sitemap.xml         Page list for Google Search Console
robots.txt          Points crawlers to the sitemap
404.html            Shown for broken links
images/
  profile.jpg       Portrait (900px wide, web-compressed)
  og-image.jpg      1200x630 card shown when the site is shared on LinkedIn, Facebook, etc.
  favicon.svg/.ico  Tab icons
  projects/*.jpg    Project screenshots (1200x800 JPG, ~70-200 KB each)
CV/                 CV PDFs

ADDING A PROJECT
----------------
1. Save a screenshot as images/projects/<name>.jpg at 1200x800, around 80% JPG quality.
   Large PNG screenshots slow the page down; keep each image under ~250 KB.
2. Copy an existing <article class="portfolio-project"> block in all-projects.html
   (and optionally a project-card in index.html) and update the text, link, and image.
3. Update <lastmod> in sitemap.xml.

SEO NOTES
---------
- Each page has a canonical URL, Open Graph/Twitter tags, and index.html has
  Person structured data (JSON-LD). If the site moves to a new domain, search
  for "roda-portfolio.rodajohnvincent35.workers.dev" and replace it in both HTML files, 404.html, robots.txt,
  and sitemap.xml.
- Submit sitemap.xml in Google Search Console once after deploying.
- Check the share preview with LinkedIn Post Inspector:
  https://www.linkedin.com/post-inspector/

_originals/ holds the full-size images before compression. It is git-ignored
and not needed on the live site.
- wrangler.jsonc: Cloudflare Worker settings (404 page, URL handling).
- .assetsignore: repo files that are not published to the website.
