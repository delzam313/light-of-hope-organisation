# Light of Hope Organisation website refresh

This package is a replacement static website prepared for the repository:
https://github.com/delzam313/light-of-hope-organisation

## Files
- Nine HTML pages: Home, About, Programs, Gallery, News, Get involved, Volunteer, Donate and Contact.
- `css/style.css`: responsive styling.
- `js/main.js`: mobile navigation, current year and configurable form handling.
- `sitemap.xml` and `robots.txt`: search-engine discovery files.

## Important items to complete before public launch
1. The About page uses broad mission wording only. Add the organisation's approved founding story, location served, leadership and registration details.
2. The programme page describes possible focus areas. Confirm which programmes are active and edit the wording to match real work.
3. Gallery photos are illustrative stock images, not photos of the organisation's activities. Replace them with images the organisation owns or has permission to publish. Obtain informed consent, especially for children.
4. Contact phone, email and physical location were not supplied, so they have not been invented.
5. Contact, volunteer and donation enquiry forms are designed but do not send until endpoints are configured. In `js/main.js`, set `window.LOH_FORM_ENDPOINTS` to the approved JSON endpoints for `contact`, `volunteer` and `donation`. The forms explicitly tell visitors when they are not connected.
6. The Donate page does not take payments and contains no unverified account details. Add a trusted payment service only after the organisation has approved it and has a secure integration.
7. Structured data identifies the organisation by name and website only. Do not add unverified address, registration number, phone or email.
8. The sitemap lists the published public pages. The `admin.html` demo is intentionally not included.

## Publish on GitHub Pages
1. Download and extract this ZIP.
2. Open the repository's `main` branch.
3. Upload/replace the HTML files and upload the `css` and `js` folders, plus `sitemap.xml` and `robots.txt`, preserving folder structure.
4. Commit the changes.
5. Wait for GitHub Pages to deploy, then check the live site.
6. Submit `sitemap.xml` in Google Search Console after the file is live.

GitHub Pages is static hosting. It does not provide a server for processing forms, user accounts or payments.
