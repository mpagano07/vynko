import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

/**
 * Card Open Graph compartida por las landings SEO prioritarias.
 *
 * La imagen se genera por código (sin asset binario en el repo) y se cachea en
 * el build. Los textos van en ASCII a propósito: el cuerpo usa la fuente por
 * defecto de Satori, que no trae todos los glifos acentuados.
 *
 * Next resuelve `opengraph-image.tsx` con prioridad sobre el objeto `metadata`,
 * así que la landing NO debe declarar `openGraph.images` a mano. Cada segmento
 * sólo llama a este helper con su copy.
 */
export const OG_IMAGE_SIZE = { width: 1200, height: 630 };
export const OG_IMAGE_CONTENT_TYPE = 'image/png';

let logoDataUrl: Promise<string> | null = null;

function getLogoDataUrl(): Promise<string> {
  logoDataUrl ??= readFile(join(process.cwd(), 'public/icons/icon-512.png'), 'base64').then(
    (base64) => `data:image/png;base64,${base64}`
  );
  return logoDataUrl;
}

type MarketingOgImageOptions = {
  /** Etiqueta corta arriba a la derecha (ej. "Control de stock"). */
  kicker: string;
  /** Titular de la card. Mantenerlo corto para que no se corte. */
  title: string;
  /** Hasta 3 pastillas con beneficios. */
  pills: readonly string[];
};

export async function createMarketingOgImage({
  kicker,
  title,
  pills,
}: MarketingOgImageOptions): Promise<ImageResponse> {
  const logoSrc = await getLogoDataUrl();

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundImage: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori no soporta next/image */}
          <img src={logoSrc} width={104} height={104} alt="" style={{ borderRadius: 24 }} />
          <div style={{ display: 'flex', fontSize: 64, fontWeight: 700, letterSpacing: -1 }}>
            Vynko
          </div>
          <div
            style={{
              display: 'flex',
              marginLeft: 'auto',
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: 2,
              textTransform: 'uppercase',
              color: '#93c5fd',
            }}
          >
            {kicker}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            maxWidth: 1000,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -2,
          }}
        >
          {title}
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {pills.slice(0, 3).map((pill) => (
            <div
              key={pill}
              style={{
                display: 'flex',
                padding: '12px 26px',
                borderRadius: 999,
                border: '2px solid #3b82f6',
                color: '#dbeafe',
                fontSize: 26,
              }}
            >
              {pill}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...OG_IMAGE_SIZE }
  );
}
