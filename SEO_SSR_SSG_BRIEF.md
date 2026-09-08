# SEO SSR/SSG Migration Brief

## Goal

Make the public website more SEO friendly while keeping the current user-facing functionality intact.

The main SEO problem is that public pages are currently rendered as a React SPA. A crawler first receives a mostly empty `index.html`, then React loads, then API calls fetch page content and update meta tags in the browser. This can work for some crawlers, but it is weaker for SEO and often unreliable for social previews.

The target improvement is that every public URL should return meaningful HTML immediately, including:

- page title
- meta description
- canonical URL
- Open Graph tags
- Twitter card tags
- structured data JSON-LD
- visible page content

## Functionality Impact

The website functionality should remain the same.

Public users should still be able to:

- visit the homepage
- view blog lists and blog detail pages
- view client-created dynamic pages
- view service pages
- submit contact forms
- browse categories

Admin users should still be able to:

- log in
- create and edit pages
- create and edit posts
- manage media
- update SEO fields
- manage service/about/contact/giving-back page content

The main change is not what users can do. The main change is how public pages are delivered to browsers and search engines.

## Current Behavior

Current public page flow:

```txt
Browser requests URL
Express/API serves data separately
React app loads in browser
React fetches content with API calls
SEO component updates document title and meta tags after JavaScript runs
```

This is weaker for SEO because the first HTML response does not contain the final page content and route-specific metadata.

## Desired Behavior

SSR/SSG public page flow:

```txt
Browser or crawler requests URL
Server/build output provides HTML with page content and SEO tags
React loads afterward for interactivity
```

This is stronger because crawlers, social platforms, and browsers receive useful HTML immediately.

## Recommended Approach

For this project, the safest staged approach is:

1. Keep the admin area as a React SPA.
2. Improve the existing SEO component with canonical URLs, Open Graph fields, Twitter fields, and structured data support.
3. Add server-generated `sitemap.xml` and `robots.txt`.
4. Add Express dynamic meta rendering for public routes as the first practical SEO upgrade.
5. Later migrate public pages to SSR/SSG if SEO becomes a major business channel.

This avoids a large rewrite immediately while still fixing the most visible SEO gaps.

## Full SSR/SSG Migration Scope

A full SSR/SSG migration would affect a medium-to-large amount of code.

Likely changes:

- Move public routing from `react-router-dom` routes to an SSR-capable framework route system, such as Next.js or Remix.
- Convert public page data fetching from browser-only `useEffect` calls to server loaders or build-time fetches.
- Replace the current browser-based `SEO.jsx` behavior with framework-level metadata generation.
- Guard browser-only code such as `window`, `document`, `localStorage`, and `navigator`.
- Keep admin pages client-rendered, or mount the current admin SPA separately.
- Update the build and deployment process to support server rendering or static generation.

## Deployment Impact

If using full SSR:

- Deployment changes are required.
- The site needs a Node-compatible host or SSR platform.
- Static file upload alone is usually not enough.
- Good deployment targets include a VPS, Render, Railway, Vercel, or another Node server environment.

If using SSG/static export:

- Deployment can stay closer to the current static upload process.
- Public pages must be generated at build time.
- When a client creates or edits CMS content, the public static site usually needs to be rebuilt and uploaded again.

If using Express dynamic meta rendering:

- Deployment changes are small if the Express server is already deployed.
- The React build can still be uploaded/served similarly.
- Express injects route-specific SEO tags before returning `index.html`.

## Best Fit For This Project

The best near-term option is Express dynamic meta rendering plus sitemap and canonical support.

Reason:

- It works with the existing React + Express structure.
- It keeps the admin workflow mostly unchanged.
- It gives crawlers and social platforms better route-specific metadata.
- It avoids a full frontend framework migration right now.
- It keeps deployment much closer to the current process.

## When To Choose Full SSR/SSG

Choose full SSR/SSG when:

- organic traffic is a primary business channel
- blog/content SEO is a major growth strategy
- social previews must be perfect for every page
- performance and crawlability are business-critical
- the team is ready to update routing, data loading, and deployment

## Implementation Checklist

Near-term SEO improvements:

- Add canonical URL support to `SEO.jsx`.
- Add complete Open Graph and Twitter card fields.
- Add structured data for posts, pages, services, FAQs, breadcrumbs, and organization data.
- Add `sitemap.xml`.
- Add `robots.txt`.
- Choose canonical URLs for duplicate routes such as PPC pages.
- Move CKEditor loading out of public `index.html` and load it only where admin editors need it.
- Add SEO field validation in admin forms.

Long-term SSR/SSG improvements:

- Select Next.js, Remix, or another SSR/SSG strategy.
- Port public routes first.
- Keep admin as a client-rendered application.
- Replace browser-only SEO updates with server metadata.
- Test all public and admin workflows.
- Update deployment to match the chosen SSR/SSG model.

