import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  createMarketingOgImage,
} from '@/lib/marketing/og-image';

export const runtime = 'nodejs';
export const alt = 'Vynko: control de stock en tiempo real';
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpengraphImage() {
  return createMarketingOgImage({
    kicker: 'Control de stock',
    title: 'Control de stock en tiempo real',
    pills: ['Escaneo con celular', 'Alertas de reposicion', 'Multi-sucursal'],
  });
}
