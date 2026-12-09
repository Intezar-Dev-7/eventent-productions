import { createContext, type ReactNode, useContext, useEffect } from 'react';
import { SITE_CONFIG, SITE_URL } from '../data/site';

export interface SeoMetadata {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, unknown>[];
}

export interface SeoCollector {
  current: SeoMetadata | null;
}

const SeoCollectorContext = createContext<SeoCollector | null>(null);

export function SeoProvider({
  collector,
  children,
}: {
  collector?: SeoCollector;
  children: ReactNode;
}) {
  return (
    <SeoCollectorContext.Provider value={collector ?? null}>
      {children}
    </SeoCollectorContext.Provider>
  );
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  ogType = 'website',
  ogImage,
  jsonLd = [],
}: SeoMetadata) {
  const collector = useContext(SeoCollectorContext);
  const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;
  const defaultImage =
    'https://images.unsplash.com/photo-1783818412545-44e0aee96b21?auto=format&fit=crop&q=70&w=1600';
  const resolvedImage = ogImage ?? defaultImage;

  if (collector) {
    collector.current = {
      title,
      description,
      path,
      ogType,
      ogImage: resolvedImage,
      jsonLd,
    };
  }

  useEffect(() => {
    document.title = title;
    upsertMetaTag('name', 'description', description);
    upsertMetaTag('property', 'og:title', title);
    upsertMetaTag('property', 'og:description', description);
    upsertMetaTag('property', 'og:type', ogType);
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:site_name', SITE_CONFIG.brandName);
    upsertMetaTag('property', 'og:image', resolvedImage);
    upsertMetaTag('name', 'twitter:card', 'summary_large_image');
    upsertMetaTag('name', 'twitter:title', title);
    upsertMetaTag('name', 'twitter:description', description);
    upsertMetaTag('name', 'twitter:image', resolvedImage);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingScripts = document.head.querySelectorAll(
      'script[data-eventent-ld="true"]'
    );
    existingScripts.forEach((el) => el.remove());

    for (const schema of jsonLd) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-eventent-ld', 'true');
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [title, description, canonicalUrl, ogType, resolvedImage, jsonLd]);

  return null;
}

export function buildBreadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
