import React from 'react';
import { resolveImageUrl } from '../../config/api.js';

const defaultStatCards = [
  { num: '2', unit: '', label: 'WAVE LENGTH USED' },
  { num: '20+', unit: 'YRS', label: 'CLINICAL RESEARCH' },
  { num: '0', unit: '', label: 'UV EXPOSURE' },
];

export default function AboutBasicsSection({ data }) {
  const eyebrow = data?.eyebrow || 'THE SCIENCE';
  const heading = data?.heading || 'WHAT IS RED LIGHT THERAPY?';
  const bannerImage = resolveImageUrl(data?.videoBannerImage) || '/assets/about/dubai-rlt-banner.jpg';

  const explanationP1 =
    data?.explanationP1 ||
    'Red light therapy (RLT) uses specific wavelengths of red and near-infrared light to pass gently through skin and reach the cells beneath it. Unlike UV light, it carries no burning risk \u2014 it simply delivers energy your cells already know how to use.';
  const explanationP2 =
    data?.explanationP2 ||
    'Hospitals and physiotherapy clinics have used the same wavelengths for over two decades. LUMA brings that clinical-grade output into a device built for daily use at home, with no appointments and no downtime.';
  const statCards = data?.statCards && data.statCards.length > 0 ? data.statCards : defaultStatCards;

  return (
    <section
      id="about-basics"
      style={{ '--u': 'calc(100vw / 3840)' }}
      className="relative w-full bg-[#FFFFFF] text-[#000000] pb-14 sm:pb-16 lg:pb-[calc(166*var(--u))] overflow-hidden font-['Manrope']"
    >
      <div className="w-full max-w-[1440px] lg:max-w-none mx-auto px-6 sm:px-10 lg:px-0">
        {/* Centered Header */}
        <div className="text-center flex flex-col items-center">
          <p className="text-[16px] sm:text-[18px] lg:text-[calc(50*var(--u))] font-normal uppercase tracking-[0.02em] text-[#ED2024] leading-none">
            {eyebrow}
          </p>

          <h2 className="mt-2.5 sm:mt-3.5 lg:mt-[calc(44*var(--u))] text-[26px] sm:text-[36px] md:text-[44px] lg:text-[calc(100*var(--u))] font-extralight uppercase tracking-[0.02em] text-[#000000] leading-none">
            {heading}
          </h2>
        </div>

        {/* Wide Banner Image */}
        <div className="mt-7 sm:mt-9 lg:mt-[calc(80*var(--u))] lg:pl-[calc(522*var(--u))] lg:pr-[calc(518*var(--u))]">
          <div className="relative w-full lg:w-[calc(2800*var(--u))] aspect-[2800/755] min-h-[220px] sm:min-h-[280px] lg:min-h-0 lg:h-[calc(755*var(--u))] rounded-[20px] sm:rounded-[28px] lg:rounded-[calc(50*var(--u))] overflow-hidden bg-[#010101] select-none shadow-lg">
            <img
              src={bannerImage}
              alt="Red light therapy clinical demonstration"
              className="w-full h-full object-cover object-center block"
              draggable={false}
              onError={(e) => {
                if (!e.currentTarget.src.includes('/assets/about/dubai-rlt-banner.jpg')) {
                  e.currentTarget.src = '/assets/about/dubai-rlt-banner.jpg';
                }
              }}
            />
          </div>
        </div>

        {/* Bottom Row: Left Copy + 3 Red Stat Cards */}
        <div className="mt-8 sm:mt-10 lg:mt-[calc(80*var(--u))] lg:pl-[calc(522*var(--u))] lg:pr-[calc(518*var(--u))] flex flex-col lg:flex-row items-start justify-between gap-8 sm:gap-10 lg:gap-0">
          <div className="w-full lg:w-[calc(1510*var(--u))] lg:pt-[calc(18*var(--u))] text-[13px] sm:text-[14px] lg:text-[calc(30*var(--u))] font-normal tracking-[0.02em] text-[#555555] leading-[1.65] lg:leading-[calc(50*var(--u))]">
            <p className="m-0 mb-3.5 sm:mb-4 lg:mb-[calc(20*var(--u))]">
              {explanationP1}
            </p>
            <p className="m-0">
              {explanationP2}
            </p>
          </div>

          {/* Right Column: 3 Red Stat Cards */}
          <div className="w-full lg:w-auto grid grid-cols-3 gap-3 sm:gap-5 lg:flex lg:flex-row lg:items-center lg:gap-[calc(128*var(--u))] shrink-0 select-none">
            {statCards.map((card, idx) => {
              const hasPlus = String(card.num || '').includes('+');
              const baseNum = String(card.num || '').replace('+', '');
              const words = (card.label || '').split(' ');
              const line1 = words.length > 1 ? words.slice(0, Math.ceil(words.length / 2)).join(' ') : card.label;
              const line2 = words.length > 1 ? words.slice(Math.ceil(words.length / 2)).join(' ') : '';

              return (
                <div
                  key={idx}
                  className="w-full aspect-square lg:w-[calc(308*var(--u))] lg:h-[calc(308*var(--u))] rounded-[12px] sm:rounded-[16px] lg:rounded-[calc(20*var(--u))] bg-[linear-gradient(180deg,#ED2024_0%,#9D0508_100%)] flex flex-col items-center justify-center lg:justify-start lg:pt-[calc(44*var(--u))] text-center text-[#FFFFFF] px-2 lg:px-0"
                >
                  <div className="flex flex-col items-center leading-none">
                    <span className="relative inline-flex items-start text-[30px] sm:text-[40px] lg:text-[calc(100*var(--u))] font-extrabold tracking-normal leading-[0.88]">
                      {baseNum}
                      {hasPlus && (
                        <sup className="text-[16px] sm:text-[22px] lg:text-[calc(56*var(--u))] font-extrabold leading-none -mt-[2px] lg:-mt-[calc(4*var(--u))] ml-[1px]">
                          +
                        </sup>
                      )}
                    </span>
                    {card.unit && (
                      <span className="mt-0.5 lg:mt-[calc(4*var(--u))] text-[16px] sm:text-[22px] lg:text-[calc(58*var(--u))] font-extrabold uppercase tracking-normal leading-[0.9]">
                        {card.unit}
                      </span>
                    )}
                  </div>
                  <span className="mt-1.5 sm:mt-2 lg:mt-[calc(16*var(--u))] text-[9.5px] sm:text-[11.5px] lg:text-[calc(28*var(--u))] font-medium uppercase tracking-[0.02em] leading-[1.3] lg:leading-[calc(38*var(--u))]">
                    {line1}
                    {line2 && (
                      <>
                        <br />
                        {line2}
                      </>
                    )}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

    </section>
  );
}
