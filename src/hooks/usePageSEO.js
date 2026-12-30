import { useEffect } from 'react';

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function usePageSEO({ title, description, keywords, path = '/' }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | PKARTHICK ASSOCIATES`
      : 'PKARTHICK ASSOCIATES | Accounting, Tax Consultancy & Business Advisory in Avinashi';
    document.title = fullTitle;

    setMetaTag('name', 'description', description);
    setMetaTag('name', 'keywords', keywords);
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('property', 'og:description', description);
    setMetaTag('name', 'twitter:title', fullTitle);
    setMetaTag('name', 'twitter:description', description);

    const canonicalUrl = `https://pkarthickassociates.com${path}`;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    setMetaTag('property', 'og:url', canonicalUrl);
  }, [title, description, keywords, path]);
}
