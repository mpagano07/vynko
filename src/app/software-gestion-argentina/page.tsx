import type { Metadata } from 'next';
import SeoLandingPage from '@/components/marketing/SeoLandingPage';
import { buildSeoMetadata } from '@/lib/marketing/seo-landing';
import { content } from './content';

// `SeoLandingPage` ya emite el JSON-LD de la landing con el nonce de la CSP.
// Declararlo también acá duplicaría FAQPage/BreadcrumbList y la copia extra
// quedaría bloqueada por `script-src` al no llevar nonce.
export const metadata: Metadata = buildSeoMetadata(content);

export default function SoftwareGestionArgentinaPage() {
  return <SeoLandingPage content={content} />;
}
