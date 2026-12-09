import { marked } from 'marked';
import type { ImageKey } from './images';

export type BlogCategory = 'Weddings' | 'Corporate' | 'Parties' | 'Planning Tips';

export interface TocHeading {
  id: string;
  text: string;
}

export interface BlogPost {
  title: string;
  slug: string;
  category: BlogCategory;
  publishedAt: string;
  updatedAt: string;
  author: string;
  imageKey: ImageKey;
  serviceSlug: string;
  excerpt: string;
  seoTitle: string;
  seoDescription: string;
  headings: TocHeading[];
  html: string;
  readingMinutes: number;
}

const rawMarkdownFiles = import.meta.glob<string>('/src/content/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
});

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseFrontmatter(raw: string): {
  data: Record<string, string>;
  content: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n');
  if (!normalized.startsWith('---\n')) {
    return { data: {}, content: normalized };
  }

  const endIdx = normalized.indexOf('\n---\n', 4);
  if (endIdx === -1) {
    return { data: {}, content: normalized };
  }

  const fmBlock = normalized.slice(4, endIdx);
  const content = normalized.slice(endIdx + 5).trim();
  const data: Record<string, string> = {};

  for (const line of fmBlock.split('\n')) {
    const colonIdx = line.indexOf(':');
    if (colonIdx === -1) continue;
    const key = line.slice(0, colonIdx).trim();
    let value = line.slice(colonIdx + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }

  return { data, content };
}

function renderMarkdownWithToc(markdown: string): {
  html: string;
  headings: TocHeading[];
  wordCount: number;
} {
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();

  const renderer = new marked.Renderer();
  renderer.heading = ({ tokens, depth }) => {
    const text = renderer.parser.parseInline(tokens);
    const plainText = text.replace(/<[^>]+>/g, '');
    if (depth === 2) {
      let id = slugifyHeading(plainText);
      const count = usedIds.get(id) ?? 0;
      usedIds.set(id, count + 1);
      if (count > 0) {
        id = `${id}-${count + 1}`;
      }
      headings.push({ id, text: plainText });
      return `<h2 id="${id}">${text}</h2>\n`;
    }
    return `<h${depth}>${text}</h${depth}>\n`;
  };

  renderer.link = ({ href, title, tokens }) => {
    const text = renderer.parser.parseInline(tokens);
    const isExternal = href && /^https?:\/\//i.test(href);
    const titleAttr = title ? ` title="${title}"` : '';
    if (isExternal) {
      return `<a href="${href}" target="_blank" rel="noopener noreferrer"${titleAttr}>${text}</a>`;
    }
    return `<a href="${href}"${titleAttr}>${text}</a>`;
  };

  const html = marked.parse(markdown, {
    renderer,
    async: false,
    gfm: true,
  });

  const wordCount = markdown
    .replace(/[#*_`[\]()>-]/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return { html, headings, wordCount };
}

function buildBlogPosts(): BlogPost[] {
  const posts: BlogPost[] = Object.values(rawMarkdownFiles).map((raw) => {
    const { data, content } = parseFrontmatter(raw);
    const { html, headings, wordCount } = renderMarkdownWithToc(content);

    return {
      title: data.title ?? 'Untitled Article',
      slug: data.slug ?? 'article',
      category: (data.category as BlogCategory) ?? 'Planning Tips',
      publishedAt: data.publishedAt ?? '2026-01-01',
      updatedAt: data.updatedAt ?? data.publishedAt ?? '2026-01-01',
      author: data.author ?? 'Eventent Productions',
      imageKey: (data.imageKey as ImageKey) ?? 'weddingBeachArch',
      serviceSlug: data.serviceSlug ?? 'weddings',
      excerpt: data.excerpt ?? '',
      seoTitle: data.seoTitle ?? `${data.title} | Eventent Productions`,
      seoDescription: data.seoDescription ?? data.excerpt ?? '',
      headings,
      html,
      readingMinutes: Math.max(3, Math.round(wordCount / 200)),
    };
  });

  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export const BLOG_POSTS: BlogPost[] = buildBlogPosts();

export const BLOG_CATEGORIES: ('All' | BlogCategory)[] = [
  'All',
  'Weddings',
  'Corporate',
  'Parties',
  'Planning Tips',
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}

export function getRelatedBlogPosts(current: BlogPost, limit = 3): BlogPost[] {
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.slug !== current.slug && p.category === current.category
  );
  const others = BLOG_POSTS.filter(
    (p) => p.slug !== current.slug && p.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function formatReadableDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
