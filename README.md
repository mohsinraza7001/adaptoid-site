# Adaptoid E-Commerce — Website Deployment Guide

## File Structure

```
/adaptoid-site
  index.html              (main page)
  robots.txt              (search engine rules)
  sitemap.xml             (search engine sitemap)
  README.md               (this file — do not upload)
  /assets
    /css/style.css         (all styles)
    /js/script.js          (all interactions)
    /images/               (your image assets — see below)
    favicon.svg            (browser tab icon)
```

## Before You Go Live — Checklist

### 1. Fill in placeholder content

Search for `FILL IN` across the HTML file and replace every instance:

- **Contact details**: email, WhatsApp number, LinkedIn URL, social media links
- **Case study numbers**: replace placeholder metrics with your real before/after data
- **Testimonials**: replace placeholder quotes with real client testimonials
- **Stats**: verify the "95% Client Retention" stat or swap it for one you can defend
- **Ad spend managed**: add your real figure in the hero trust row if desired

### 2. Add your images

Place these in `/assets/images/`:

- `mohsin-portrait.jpg` — 800x800px square photo
- `og-image.png` — 1200x630px social sharing image

See `/assets/images/README.md` for the full list.

### 3. Connect Formspree

1. Go to [formspree.io](https://formspree.io) and create a free account
2. Create a new form and copy your endpoint URL (looks like `https://formspree.io/f/xyzabc`)
3. In `index.html`, find the two `<form>` tags (one in the contact section, one in the modal)
4. Replace `action="#"` with `action="https://formspree.io/f/YOUR_ID"` on both forms

### 4. Enable Google Analytics (optional)

1. In `index.html`, find the commented-out Google Analytics snippet in `<head>`
2. Uncomment it and replace `G-XXXXXXXXXX` with your GA4 Measurement ID

### 5. Set up SSL

Make sure your hosting has SSL enabled so the site loads over `https://`.

## Deploying to cPanel / Hosting File Manager

1. Log in to your hosting control panel (cPanel, Plesk, etc.)
2. Open **File Manager** and navigate to `public_html` (or your domain's root folder)
3. Upload ALL files and folders from `adaptoid-site`:
   - `index.html` goes directly into `public_html`
   - `robots.txt` goes directly into `public_html`
   - `sitemap.xml` goes directly into `public_html`
   - The entire `assets` folder goes into `public_html`
4. Do NOT upload `README.md` — it's for your reference only

Your final structure on the server should look like:

```
public_html/
  index.html
  robots.txt
  sitemap.xml
  assets/
    css/style.css
    js/script.js
    images/
      mohsin-portrait.jpg
      og-image.png
      (other images)
    favicon.svg
```

## After Deploying

1. Visit your domain to verify everything loads correctly
2. Test on mobile (360px and 768px widths)
3. Submit your sitemap to Google Search Console: `https://adaptoidecommerce.com/sitemap.xml`
4. Run a Lighthouse audit in Chrome DevTools to verify performance scores
5. Test the contact form by submitting a test entry
