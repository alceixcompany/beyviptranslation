import { notFound } from 'next/navigation';
import NewsDetailClient from './NewsDetailClient';
import { getNewsBySlug } from '@/lib/news-server';

// SEO: yazı sunucuda yüklenir; başlık (H1) ve içerik ilk HTML'de gelir. Şema layout.tsx'te. (ALCEIX)
export const revalidate = 600;

type Props = { params: Promise<{ slug: string }> };

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const { haber, related, loaded } = await getNewsBySlug(slug);
  // Veritabanı okunabildiyse ve yazı yoksa gerçek 404 (soft-404 yerine)
  if (loaded && !haber) notFound();
  return <NewsDetailClient initialHaber={haber} initialRelated={related} />;
}
