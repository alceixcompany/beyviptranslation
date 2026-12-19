// GEO (ALCEIX): ChatGPT, Perplexity, Gemini gibi üretken arama motorları için /llms.txt.
// Bilgiler sitede yayında olan metinlerden alınmıştır (domain-seo ve hizmetlerimiz/[slug] sayfası); uydurma bilgi yok.
import { getSiteConfigByHost } from '@/lib/domain-seo'

export const revalidate = 86400

// Hizmet başlık ve açıklamaları src/app/hizmetlerimiz/[slug]/page.tsx ile aynı tutulmalı.
const services: [string, string, string][] = [
  ['pasaport-tercumesi', 'Pasaport Tercümesi', 'Vize, ikamet, seyahat ve resmi başvurular için pasaport çevirisi.'],
  ['yeminli-tercume', 'Yeminli Tercüme', 'Resmi kurumlarda kullanılacak evraklar için yeminli tercüman kaşeli çeviri.'],
  ['noter-onayli-tercume', 'Noter Onaylı Tercüme', 'Noter onayı gerektiren belgelerde doğru hazırlık ve süreç yönlendirmesi.'],
  ['diploma-transkript-tercumesi', 'Diploma ve Transkript Tercümesi', 'Eğitim, denklik, iş ve yurt dışı başvuruları için akademik belge tercümeleri.'],
  ['vize-evraklari-tercumesi', 'Vize Evrakları Tercümesi', 'Konsolosluk dosyaları için nüfus, banka, iş ve destek evrakı tercümeleri.'],
  ['hukuki-tercume', 'Hukuki Tercüme', 'Sözleşme, vekaletname, mahkeme ve şirket evraklarında titiz terminoloji.'],
  ['apostil-tercume', 'Apostil Tercüme', 'Yurt dışında kullanılacak belgeler için apostil şerhiyle birlikte yeminli tercüme ve doğru onay sıralaması.'],
  ['online-yeminli-tercume', 'Online Yeminli Tercüme', 'Belgenizi WhatsApp veya e-posta ile gönderin; yeminli tercüman kaşeli tercümeyi dijital olarak teslim alın.'],
]

export async function GET(request: Request) {
  const site = getSiteConfigByHost(request.headers.get('x-forwarded-host') || request.headers.get('host'))
  const url = (path: string) => `${site.url}${path}`

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    '## İletişim',
    `- Telefon: ${site.phoneDisplay}`,
    `- WhatsApp: ${site.whatsappDisplay}`,
    `- E-posta: ${site.email}`,
    ...(site.instagram ? [`- Instagram: ${site.instagram}`] : []),
    `- Hizmet bölgesi: ${site.areaServed.join(', ')}; belgeler WhatsApp veya e-posta ile online gönderilebilir.`,
    '',
    '## Ana sayfalar',
    `- [Ana sayfa](${url('/')})`,
    `- [Hizmetlerimiz](${url('/hizmetlerimiz')})`,
    `- [Hizmet bölgelerimiz](${url('/hizmet-bolgelerimiz')})`,
    `- [Blog / Haberler](${url('/haberler')})`,
    `- [Hakkımızda](${url('/hakkimizda')})`,
    `- [İletişim](${url('/iletisim')})`,
    '',
    '## Tercüme hizmetleri',
    ...services.map(([slug, title, desc]) => `- [${title}](${url(`/hizmetlerimiz/${slug}`)}): ${desc}`),
    '',
    '## Optional',
    `- [Sitemap](${url('/sitemap.xml')})`,
    '',
  ].join('\n')

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  })
}
