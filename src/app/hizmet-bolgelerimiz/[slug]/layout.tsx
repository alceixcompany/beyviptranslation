import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createSeoMetadata } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';

type Props = {
  children: ReactNode;
  params: Promise<{ slug: string }>;
};

// SEO: slug'dan başlık üretirken Türkçe karakterler geri getirilir (ör. "tercume" -> "Tercüme") (ALCEIX)
const TR_WORDS: Record<string, string> = {
  tercume: 'Tercüme', istanbul: 'İstanbul', dosyalari: 'Dosyaları', sisli: 'Şişli', besiktas: 'Beşiktaş',
  kadikoy: 'Kadıköy', uskudar: 'Üsküdar', atasehir: 'Ataşehir', umraniye: 'Ümraniye', bagcilar: 'Bağcılar',
  bakirkoy: 'Bakırköy', beylikduzu: 'Beylikdüzü', avcilar: 'Avcılar', kucukcekmece: 'Küçükçekmece', buyukcekmece: 'Büyükçekmece',
  sariyer: 'Sarıyer', eyupsultan: 'Eyüpsultan', gaziosmanpasa: 'Gaziosmanpaşa', bayrampasa: 'Bayrampaşa', gungoren: 'Güngören',
  basaksehir: 'Başakşehir', cekmekoy: 'Çekmeköy', sancaktepe: 'Sancaktepe', ikamet: 'İkamet', resmi: 'Resmî', belge: 'Belge',
};

function titleFromSlug(slug: string) {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => TR_WORDS[word] ?? word.charAt(0).toLocaleUpperCase('tr-TR') + word.slice(1))
    .join(' ');
}

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const [{ slug }, site] = await Promise.all([params, getRequestSiteConfig()]);
  const title = titleFromSlug(slug);

  return createSeoMetadata({
    title: /tercüme/i.test(title) ? `${title} | Yeminli Tercüman` : `${title} Yeminli Tercüman`,
    description: `${title} bölgesinde yeminli tercüman, noter onaylı tercüme, pasaport, vize, diploma ve resmi evrak tercümesi hizmetleri.`,
    path: `/hizmet-bolgelerimiz/${slug}`,
    image: '/beyvip/hero.png',
    keywords: [`${title.toLocaleLowerCase('tr-TR')} yeminli tercuman`, `${title.toLocaleLowerCase('tr-TR')} noter onayli tercume`],
    site,
  });
}

export default function ServiceAreaDetailLayout({ children }: Props) {
  return children;
}
