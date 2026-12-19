import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getHeadTags, getPageMetadata, site } from './metadata';

export default function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const page = getPageMetadata(pathname, import.meta.env.VITE_SITE_URL || site.url);
    document.head.querySelectorAll('[data-seo]').forEach(element => element.remove());
    for (const { tag, attrs = {}, text } of getHeadTags(page)) {
      const element = document.createElement(tag);
      element.setAttribute('data-seo', '');
      for (const [name, value] of Object.entries(attrs)) element.setAttribute(name, value);
      if (text) element.textContent = text;
      document.head.append(element);
    }
  }, [pathname]);
  return null;
}
