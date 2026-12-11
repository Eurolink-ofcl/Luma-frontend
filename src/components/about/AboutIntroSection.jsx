import React from 'react';

export default function AboutIntroSection({ onNavigateHome }) {
  const handleHomeClick = (e) => {
    if (onNavigateHome) {
      e.preventDefault();
      onNavigateHome();
    }
  };

  return (
    <section
      id="about-intro"
      style={{ '--u': 'calc(100vw / 3840)' }}
      className="relative w-full bg-[#FFFFFF] text-[#000000] pt-8 sm:pt-10 lg:pt-[calc(105*var(--u))] pb-8 sm:pb-10 lg:pb-[calc(90*var(--u))] overflow-hidden font-['Manrope']"
    >
      <div className="w-full max-w-[1440px] lg:max-w-none mx-auto px-6 sm:px-10 lg:px-0">
        {/* Breadcrumb Row */}
        <nav
          aria-label="Breadcrumb"
          className="lg:pl-[calc(521*var(--u))] flex items-end gap-3 sm:gap-3.5 lg:gap-0 select-none"
        >
          <a
            href="/"
            onClick={handleHomeClick}
            aria-label="Home"
            className="inline-flex items-end hover:opacity-75 transition-opacity shrink-0"
          >
            <img
              src="/assets/about/home-icon.png"
              alt="Home"
              className="w-[16px] h-[17px] sm:w-[18px] sm:h-[19px] lg:w-[calc(40*var(--u))] lg:h-[calc(43*var(--u))] object-contain block"
              draggable={false}
            />
          </a>

          <span className="lg:ml-[calc(29*var(--u))] text-[22px] sm:text-[26px] lg:text-[calc(60*var(--u))] font-extralight text-[#000000] leading-[0.78]">
            /
          </span>

          <span className="lg:ml-[calc(28*var(--u))] text-[13px] sm:text-[14px] lg:text-[calc(30*var(--u))] font-medium tracking-normal leading-none pb-[1px] lg:pb-[calc(2*var(--u))]">
            <span className="text-[#010102]">THE </span>
            <span className="text-[#ED2024]">SCIENCE</span>
          </span>
        </nav>
      </div>
    </section>
  );
}
