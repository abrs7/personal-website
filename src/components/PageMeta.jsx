import { useEffect } from 'react';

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

const PageMeta = ({ title, description, keywords, ogTitle, ogDescription, ogType = 'website' }) => {
  useEffect(() => {
    if (title) {
      document.title = title;
    }
    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', keywords);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', ogTitle || title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', ogDescription || description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', ogType);
  }, [title, description, keywords, ogTitle, ogDescription, ogType]);

  return null;
};

export default PageMeta;
