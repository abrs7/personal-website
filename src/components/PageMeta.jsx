import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_URL = 'https://abrahamcodes.com';
const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/og-cover.png`;

const upsertMeta = (selector, attrName, attrValue, content) => {
  if (!content) return;
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const upsertCanonical = (href) => {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
};

const PageMeta = ({
  title,
  description,
  keywords,
  ogTitle,
  ogDescription,
  ogType = 'website',
  ogImage = DEFAULT_OG_IMAGE,
  noindex = false,
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (title) {
      document.title = title;
    }

    // Each route needs its own canonical, otherwise every page claims to be
    // the homepage and Google collapses them into one result.
    const canonical = `${SITE_URL}${pathname === '/' ? '/' : pathname.replace(/\/$/, '')}`;
    upsertCanonical(canonical);

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);

    upsertMeta(
      'meta[name="robots"]',
      'name',
      'robots',
      noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'
    );

    upsertMeta('meta[property="og:title"]', 'property', 'og:title', ogTitle || title);
    upsertMeta(
      'meta[property="og:description"]',
      'property',
      'og:description',
      ogDescription || description
    );
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
    upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonical);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', ogImage);

    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', ogTitle || title);
    upsertMeta(
      'meta[name="twitter:description"]',
      'name',
      'twitter:description',
      ogDescription || description
    );
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', ogImage);
  }, [title, description, keywords, ogTitle, ogDescription, ogType, ogImage, noindex, pathname]);

  return null;
};

export default PageMeta;
