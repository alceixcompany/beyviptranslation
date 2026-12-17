import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import PageHero from '@/components/PageHero';
import JsonLd from '@/components/JsonLd';
import { absoluteUrl, breadcrumbJsonLd, createSeoMetadata } from '@/lib/seo';
import { serviceContent } from '@/lib/service-content';
import { getRequestSiteConfig } from '@/lib/server-seo';

const services = {
  'pasaport-tercumesi': {
    title: 'Pasaport Tercümesi',
    description: 'Vize, ikamet, seyahat ve resmi başvurular için pasaport çevirisi.',
    image: '/beyvip/passport.png',
    points: ['Vize ve ikamet dosyaları', 'Hızlı belge inceleme', 'Resmi başvuruya uygun teslim'],
  },
  'yeminli-tercume': {
    title: 'Yeminli Tercüme',
    description: 'Resmi kurumlarda kullanılacak evraklar için yeminli tercüman kaşeli çeviri.',
    image: '/beyvip/legal.png',
    points: ['Kaşeli tercüme', 'Belge türüne uygun format', 'Kontrollü teslim süreci'],
  },
  'noter-onayli-tercume': {
    title: 'Noter Onaylı Tercüme',
    description: 'Noter onayı gerektiren belgelerde doğru hazırlık ve süreç yönlendirmesi.',
    image: '/beyvip/legal.png',
    points: ['Noter uygunluğu', 'Onay öncesi belge kontrolü', 'Resmi işlemler için yönlendirme'],
  },
  'diploma-transkript-tercumesi': {
    title: 'Diploma ve Transkript Tercümesi',
    description: 'Eğitim, denklik, iş ve yurt dışı başvuruları için akademik belge tercümeleri.',
    image: '/beyvip/about.png',
    points: ['Diploma ve transkript', 'Denklik dosyaları', 'Akademik terminoloji'],
  },
  'vize-evraklari-tercumesi': {
    title: 'Vize Evrakları Tercümesi',
    description: 'Konsolosluk dosyaları için nüfus, banka, iş ve destek evrakı tercümeleri.',
    image: '/beyvip/passport.png',
    points: ['Konsolosluk dosyası', 'Kimlik ve nüfus evrakları', 'Başvuru amacına uygun hazırlık'],
  },
  'hukuki-tercume': {
    title: 'Hukuki Tercüme',
    description: 'Sözleşme, vekaletname, mahkeme ve şirket evraklarında titiz terminoloji.',
    image: '/beyvip/legal.png',
    points: ['Sözleşme ve vekaletname', 'Şirket evrakları', 'Hukuki terminoloji dikkati'],
  },
  // SEO: hedef anahtar kelimeler için yeni hizmet sayfaları (ALCEIX)
  'apostil-tercume': {
    title: 'Apostil Tercüme',
    description: 'Yurt dışında kullanılacak belgeler için apostil şerhiyle birlikte yeminli tercüme ve doğru onay sıralaması.',
    image: '/beyvip/legal.png',
    points: ['Apostil ve konsolosluk ayrımı', 'Doğru onay sıralaması', 'Apostil şerhiyle birlikte tercüme'],
  },
  'online-yeminli-tercume': {
    title: 'Online Yeminli Tercüme',
    description: 'Belgenizi WhatsApp veya e-posta ile gönderin; yeminli tercüman kaşeli tercümeyi dijital olarak teslim alın.',
    image: '/beyvip/passport.png',
    points: ['Ofise gelmeden belge gönderimi', 'Kaşeli dijital teslim', 'Gerekirse noter ve basılı nüsha'],
  },
} as const;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return Object.keys(services).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const service = services[slug as keyof typeof services];
  const site = await getRequestSiteConfig();

  if (!service) {
    return createSeoMetadata({
      title: 'Hizmet Bulunamadı',
      description: `${site.name} hizmet detayı bulunamadı.`,
      path: '/hizmetlerimiz',
      site,
    });
  }

  return createSeoMetadata({
    title: `${site.locationName} ${service.title}`,
    description: `${site.locationName} ${service.title.toLocaleLowerCase('tr-TR')}: ${service.description}`,
    path: `/hizmetlerimiz/${slug}`,
    image: service.image,
    keywords: [service.title.toLocaleLowerCase('tr-TR'), `${site.locationName.toLocaleLowerCase('tr-TR')} ${service.title.toLocaleLowerCase('tr-TR')}`],
    site,
  });
}

const ServiceDetailPage = async ({ params }: Props) => {
  const { slug } = await params;
  const service = services[slug as keyof typeof services];

  if (!service) {
    notFound();
  }

  const content = serviceContent[slug];
  const site = await getRequestSiteConfig();
  const path = `/hizmetlerimiz/${slug}`;
  const jsonLd: Array<Record<string, unknown>> = [
    breadcrumbJsonLd([
      { name: 'Ana Sayfa', path: '/' },
      { name: 'Hizmetlerimiz', path: '/hizmetlerimiz' },
      { name: service.title, path },
    ], site),
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${site.locationName} ${service.title}`,
      serviceType: service.title,
      description: service.description,
      url: absoluteUrl(path, site),
      areaServed: [{ '@type': 'City', name: 'İstanbul' }, { '@type': 'Country', name: 'Türkiye' }],
      provider: { '@type': 'ProfessionalService', name: site.name, url: site.url },
    },
  ];
  if (content) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: content.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }

  return (
    <main className="page-flow min-h-screen">
      <JsonLd data={jsonLd} />
      <PageHero
        eyebrow="BEYVIP Hizmeti"
        title={service.title}
        description={service.description}
        image={service.image}
        imageAlt={service.title}
      />

      <section className="lale-light-section py-24 sm:py-28">
        <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-7 lg:grid-cols-[0.92fr_1.08fr] lg:px-10">
          <div className="relative min-h-[420px] overflow-hidden rounded-[18px] border border-[rgba(195,149,58,0.18)] bg-white shadow-[0_24px_70px_rgba(17,17,17,0.10)]">
            <Image src={service.image} alt={service.title} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </div>

          <div className="self-center">
            <div className="lale-kicker">SÜREÇ</div>
            <h2 className="mt-6 font-serif text-4xl leading-tight text-[var(--dream-dark)]">
              Belgeniz için net, hızlı ve kontrollü tercüme akışı
            </h2>
            <p className="mt-5 text-sm leading-8 text-[var(--dream-text)] sm:text-base">
              Belgenizi WhatsApp veya e-posta ile ilettiğinizde evrak türü, hedef dil,
              onay ihtiyacı ve teslim beklentisi birlikte değerlendirilir.
            </p>

            <div className="mt-8 space-y-4">
              {service.points.map((point) => (
                <div key={point} className="flex items-center gap-3 rounded-[14px] border border-[rgba(195,149,58,0.16)] bg-white/80 px-4 py-4">
                  <FiCheckCircle className="h-5 w-5 shrink-0 text-[var(--lale-gold)]" />
                  <span className="text-sm text-[var(--dream-dark)]">{point}</span>
                </div>
              ))}
            </div>

            <Link href="/iletisim" className="lale-gold-button mt-8 gap-3">
              Teklif Al
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
      {content && (
        <>
          {/* SEO: hizmete özel içerik, süreç, SSS ve ilgili rehberler (ALCEIX) */}
          <section className="lale-light-section pb-20 sm:pb-24">
            <div className="relative mx-auto max-w-5xl px-5 sm:px-7 lg:px-10">
              <div className="lale-kicker">REHBER</div>
              <h2 className="mt-6 font-serif text-3xl leading-tight text-[var(--dream-dark)] sm:text-4xl">
                İstanbul {service.title.toLocaleLowerCase('tr-TR')} hakkında bilmeniz gerekenler
              </h2>
              {content.intro.map((p) => (
                <p key={p.slice(0, 24)} className="mt-5 text-sm leading-8 text-[var(--dream-text)] sm:text-base">{p}</p>
              ))}

              <h3 className="mt-12 font-serif text-2xl text-[var(--dream-dark)]">{content.docsTitle}</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {content.docs.map((d) => (
                  <li key={d} className="flex items-center gap-3 rounded-[14px] border border-[rgba(195,149,58,0.16)] bg-white/80 px-4 py-4">
                    <FiCheckCircle className="h-5 w-5 shrink-0 text-[var(--lale-gold)]" />
                    <span className="text-sm text-[var(--dream-dark)]">{d}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-12 font-serif text-2xl text-[var(--dream-dark)]">Süreç nasıl ilerler?</h3>
              <ol className="mt-6 grid gap-4 sm:grid-cols-2">
                {content.steps.map((st, i) => (
                  <li key={st.title} className="rounded-[18px] border border-[rgba(195,149,58,0.18)] bg-white/85 p-5">
                    <span className="text-xs font-semibold tracking-widest text-[var(--lale-gold)]">ADIM {i + 1}</span>
                    <p className="mt-2 font-medium text-[var(--dream-dark)]">{st.title}</p>
                    <p className="mt-2 text-sm leading-7 text-[var(--dream-text)]">{st.text}</p>
                  </li>
                ))}
              </ol>

              <h2 className="mt-16 font-serif text-3xl leading-tight text-[var(--dream-dark)]">Sık sorulan sorular</h2>
              <div className="mt-6 space-y-3">
                {content.faqs.map((f) => (
                  <details key={f.q} className="group rounded-[22px] border border-[rgba(223,167,69,0.22)] bg-white/88 px-5 py-4 sm:px-7">
                    <summary className="cursor-pointer list-none text-sm font-medium leading-7 text-[var(--dream-dark)] sm:text-base">{f.q}</summary>
                    <p className="mt-3 text-sm leading-7 text-[var(--dream-text)]">{f.a}</p>
                  </details>
                ))}
              </div>

              <h3 className="mt-12 font-serif text-2xl text-[var(--dream-dark)]">İlgili rehberler</h3>
              <ul className="mt-5 space-y-2">
                {content.related.map((r) => (
                  <li key={r.href}>
                    <Link href={r.href} className="inline-flex items-center gap-2 text-sm text-[var(--dream-dark)] underline decoration-[var(--lale-gold)] underline-offset-4 hover:text-[var(--lale-gold)]">
                      {r.label}
                      <FiArrowRight className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </>
      )}
    </main>
  );
};

export default ServiceDetailPage;
