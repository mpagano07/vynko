import type { Metadata } from 'next';
import { serializeJsonLd } from '@/lib/marketing/seo-landing';
import SeoLandingPage from '@/components/marketing/SeoLandingPage';
import { buildSeoJsonLd, buildSeoMetadata } from '@/lib/marketing/seo-landing';
import { content } from './content';

const baseMetadata = buildSeoMetadata(content);
const jsonLd = buildSeoJsonLd(content);

export const metadata: Metadata = {
  ...baseMetadata,
  openGraph: {
    ...baseMetadata.openGraph,
    images: [
      {
        url: '/og/control-de-stock.png',
        width: 1200,
        height: 630,
        alt: 'Vynko: control de stock en tiempo real',
      },
    ],
  },
};

export default function ControlDeStockPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <SeoLandingPage content={content} />
    </>
  );
}
