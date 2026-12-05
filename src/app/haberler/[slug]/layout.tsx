import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { cache } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, breadcrumbJsonLd, createSeoMetadata } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';

// SEO: başlık/açıklama yazının kendi alanlarından (önceden slug'dan üretiliyordu) + BlogPosting şeması (ALCEIX)
export const revalidate = 600;

type Props = {
  children: ReactNode;
  params: Promise<{ slug: string }>;
};

type NewsDoc = {
  title?: string;
  subtitle?: string;
  description?: string;
  content?: string;
  imageUrl?: string;
  tags?: string[];
  isActive?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
};

function createSlug(value: string): string {
  return value
    .toLowerCase()
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
}

function shorten(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(' ');
  return (space > 40 ? cut.slice(0, space) : cut).trim() + '…';
}

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1))
    .join(' ');
}

// SEO: 65 karakteri aşan başlığı ayraçta ya da kelime sınırında kısaltır (görünen başlık değişmez) (ALCEIX)
function fitTitle(title: string): string {
  const t = title.trim();
  if (t.length <= 65) return t;
  for (const sep of [': ', '? ', ' – ', ' - ', ', ']) {
    const i = t.indexOf(sep);
    if (i >= 30 && i < 65) return t.slice(0, sep.startsWith('?') ? i + 1 : i).trim();
  }
  const words = t.slice(0, 61).split(/\s+/);
  if (t.charAt(61) !== ' ') words.pop();
  while (words.length > 3 && ['ve', 'ile', 'için', 'bir', 'da', 'de', 'ne', 'mi', 'veya'].includes(words[words.length - 1].toLocaleLowerCase('tr-TR'))) words.pop();
  return words.join(' ').replace(/[,:;–-]+$/, '').trim();
}

// Alt başlık kısaysa (<90) yazı gövdesinin başıyla tamamlanır
function metaSummary(haber: NewsDoc): string {
  const lead = (haber.subtitle || haber.description || '').trim();
  const body = stripHtml(haber.content || '');
  if (lead.length >= 90 || !body) return lead || body;
  return (lead + (lead && !/[.!?]$/.test(lead) ? '.' : '') + ' ' + body).trim();
}

function toIso(value: unknown): string | undefined {
  if (!value) return undefined;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: unknown }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toISOString();
  }
  return undefined;
}

const getAllNews = cache(async (): Promise<NewsDoc[]> => {
  try {
    const snapshot = await getDocs(collection(db, 'haberler'));
    return snapshot.docs.map((doc) => doc.data() as NewsDoc);
  } catch (error) {
    console.error('Haber SEO verisi okunamadı:', error);
    return [];
  }
});

async function findNews(slug: string): Promise<NewsDoc | null> {
  const all = await getAllNews();
  return all.find((h) => h.isActive !== false && Boolean(h.title) && createSlug(h.title || '') === slug) ?? null;
}

function imageFor(haber: NewsDoc | null): string | undefined {
  return haber?.imageUrl && /^https?:\/\//.test(haber.imageUrl) ? haber.imageUrl : undefined;
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const [{ slug }, site] = await Promise.all([params, getRequestSiteConfig()]);
  const haber = await findNews(slug);
  const title = haber?.title || titleFromSlug(slug);
  const summary = haber ? metaSummary(haber) : '';
  const description = summary
    ? shorten(summary, 155)
    : shorten(`${site.name} blog: ${title}. Yeminli tercüme, noter onaylı tercüme ve resmi evrak süreçleri hakkında bilgi alın.`, 155);

  return createSeoMetadata({
    title: fitTitle(title),
    description,
    path: `/haberler/${slug}`,
    image: imageFor(haber) || '/beyvip/hero.png',
    keywords: [...(haber?.tags ?? []), title.toLocaleLowerCase('tr-TR'), `${site.locationName.toLocaleLowerCase('tr-TR')} tercume`],
    type: 'article',
    publishedTime: toIso(haber?.createdAt),
    modifiedTime: toIso(haber?.updatedAt),
    site,
  });
}

export default async function NewsDetailLayout({ children, params }: Props) {
  const [{ slug }, site] = await Promise.all([params, getRequestSiteConfig()]);
  const haber = await findNews(slug);
  const path = `/haberler/${slug}`;
  const jsonLd = haber && haber.title
    ? [
        breadcrumbJsonLd(
          [
            { name: 'Ana Sayfa', path: '/' },
            { name: 'Blog', path: '/haberler' },
            { name: haber.title, path },
          ],
          site
        ),
        {
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: haber.title,
          description: shorten(haber.subtitle || haber.description || stripHtml(haber.content || ''), 300),
          image: absoluteUrl(imageFor(haber) || site.defaultImage, site),
          datePublished: toIso(haber.createdAt),
          dateModified: toIso(haber.updatedAt) || toIso(haber.createdAt),
          author: { '@type': 'Organization', name: site.name, url: site.url },
          publisher: { '@type': 'Organization', name: site.name, logo: { '@type': 'ImageObject', url: absoluteUrl(site.logo, site) } },
          mainEntityOfPage: absoluteUrl(path, site),
          inLanguage: 'tr-TR',
        },
      ]
    : null;

  return (
    <>
      {jsonLd && <JsonLd data={jsonLd} />}
      {children}
    </>
  );
}
