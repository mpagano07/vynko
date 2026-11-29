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
        url: '/og/alternativa-a-excel.png',
        width: 1200,
        height: 630,
        alt: 'Vynko: alternativa a Excel para gestión de stock',
      },
    ],
  },
};

export default function AlternativaAExcelPage() {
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
