import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppRoutes } from './AppRoutes';
import { SeoProvider, type SeoCollector } from './components/SeoHead';
import { SERVICES } from './data/services';
import { BLOG_POSTS } from './data/blog';

export function getPrerenderRoutes(): string[] {
  return [
    '/',
    '/services',
    ...SERVICES.map((s) => `/services/${s.slug}`),
    '/plan',
    '/inspiration',
    '/why-choose-us',
    '/about',
    '/faq',
    '/contact',
    '/blog',
    ...BLOG_POSTS.map((p) => `/blog/${p.slug}`),
  ];
}

export function render(url: string) {
  const collector: SeoCollector = { current: null };

  const html = renderToString(
    <SeoProvider collector={collector}>
      <MotionConfig reducedMotion="user">
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </MotionConfig>
    </SeoProvider>
  );

  return {
    html,
    seo: collector.current,
  };
}
