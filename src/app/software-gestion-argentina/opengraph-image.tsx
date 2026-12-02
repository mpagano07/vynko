import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  createMarketingOgImage,
} from '@/lib/marketing/og-image';

export const runtime = 'nodejs';
export const alt = 'Vynko: sistema de gestion para comercios argentinos';
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpengraphImage() {
  return createMarketingOgImage({
    kicker: 'Gestion en Argentina',
    title: 'Gestiona tu comercio en pesos',
    pills: ['Stock y caja', 'Varias sucursales', 'Soporte en espanol'],
  });
}
