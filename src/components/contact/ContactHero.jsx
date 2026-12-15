import React from 'react';
import { resolveImageUrl } from '../../config/api.js';

export default function ContactHero({ data }) {
  if (!data) return null;

  const title = data.title || '';
  const subtitle = data.subtitle || '';
  const bgImage = resolveImageUrl(data.bgImage) || '';
  const bgWebp = resolveImageUrl(data.bgWebp) || '';

  return (
    <section
      id="contact-hero"
      style={{ '--u': 'calc(100vw / 3840)' }}
      className="relative w-full aspect-[3840/1121] h-[calc(1121*var(--u))] min-h-[380px] sm:min-h-[440px] md:min-h-[500px] lg:min-h-0 bg-[#0a0002] overflow-hidden font-['Manrope'] select-none flex flex-col justify-start"
    >
      <style>{`
        #contact-hero-bg {
          object-position: 35% 0%;
        }
        @media (min-width: 1024px) {
          #contact-hero-bg {
            object-position: 50% 0%;
          }
        }
      `}</style>

      {/* Background Photo from CMS */}
      {bgImage && (
        <picture>
          {bgWebp && <source srcSet={bgWebp} type="image/webp" />}
          <img
            id="contact-hero-bg"
            src={bgImage}
            alt={title || 'LUMA Red Light Therapy Experience'}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            draggable={false}
          />
        </picture>
      )}

      {/* Atmospheric Contrast Gradient on mobile to ensure pristine legibility */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/50 to-transparent lg:hidden pointer-events-none" />

      {/* Content Container */}
      {(title || subtitle) && (
        <div className="relative z-10 w-full max-w-[1440px] lg:max-w-none mx-auto px-5 sm:px-8 lg:px-0 lg:pl-[calc(531*var(--u))] pt-[100px] sm:pt-[130px] md:pt-[160px] lg:pt-[calc(487*var(--u))] pb-8 sm:pb-12 lg:pb-0 flex flex-col items-start justify-center">
          {title && (
            <h1 className="text-[28px] sm:text-[38px] md:text-[50px] lg:text-[calc(150*var(--u))] font-bold uppercase tracking-normal leading-[1.05] lg:leading-[calc(140*var(--u))] text-[#FFFFFF] max-w-none select-none">
              {title}
            </h1>
          )}

          {subtitle && (
            <p className="mt-3 sm:mt-4 lg:mt-[calc(98*var(--u))] text-[11px] sm:text-[14px] md:text-[16px] lg:text-[calc(33*var(--u))] font-normal italic uppercase tracking-[0.2em] text-[#FFFFFF]/90 leading-none">
              {subtitle}
            </p>
          )}
        </div>
      )}
    </section>
  );
}

