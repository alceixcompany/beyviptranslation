import Hero from '@/components/Hero';
import Services from '@/components/Services';
import News from '@/components/News';
import Gallery from '@/components/Gallery';
import WhyChooseUs from '@/components/WhyChooseUs';
import References from '@/components/References';
import FAQ from '@/components/FAQ';
import Contact from '@/components/Contact';
import JsonLd from '@/components/JsonLd';
import CountryFlagSlider from '@/components/CountryFlagSlider';
import ServicePerks from '@/components/ServicePerks';
import { localBusinessJsonLd, websiteJsonLd } from '@/lib/seo';
import { getRequestSiteConfig } from '@/lib/server-seo';
import { homeFaqs } from '@/lib/home-faqs';

// AEO (ALCEIX): ana sayfada görünen SSS için FAQPage şeması
const homeFaqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: homeFaqs.map(({ question, answer }) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default async function Home() {
  const site = await getRequestSiteConfig();

  return (
    <main className="home-flow min-h-screen">
      <JsonLd data={[localBusinessJsonLd(site), websiteJsonLd(site), homeFaqJsonLd]} />
      <Hero />
      <CountryFlagSlider compact />
      <WhyChooseUs />
      <Services />
      <ServicePerks />
      <Gallery />
      <References />
      <FAQ />
      <News />
      <Contact />
    </main>
  );
}
