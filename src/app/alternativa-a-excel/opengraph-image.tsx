import {
  OG_IMAGE_CONTENT_TYPE,
  OG_IMAGE_SIZE,
  createMarketingOgImage,
} from '@/lib/marketing/og-image';

export const runtime = 'nodejs';
export const alt = 'Vynko: alternativa a Excel para gestion de stock';
export const size = OG_IMAGE_SIZE;
export const contentType = OG_IMAGE_CONTENT_TYPE;

export default function OpengraphImage() {
  return createMarketingOgImage({
    kicker: 'Alternativa a Excel',
    title: 'Deja Excel sin perder tu inventario',
    pills: ['Importa tu planilla', 'Stock automatico', 'Reportes listos'],
  });
}
