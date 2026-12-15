import React, { useState, useEffect } from 'react';
import AboutHero from '../components/about/AboutHero';
import AboutIntroSection from '../components/about/AboutIntroSection';
import AboutBasicsSection from '../components/about/AboutBasicsSection';
import AboutScienceSection from '../components/about/AboutScienceSection';
import AboutBenefitsSection from '../components/about/AboutBenefitsSection';
import AboutSafetyTechSection from '../components/about/AboutSafetyTechSection';
import AboutShopSection from '../components/about/AboutShopSection';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? `${window.location.origin}/api`
    : 'http://localhost:5000/api');

export default function AboutPage({ onNavigateHome, onOpenCart }) {
  const [pageContent, setPageContent] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch dynamic CMS content from MongoDB
  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/pages/about`)
      .then((res) => {
        if (!res.ok) throw new Error('CMS API response not ok');
        return res.json();
      })
      .then((data) => {
        if (isMounted && data && data.success && data.data) {
          setPageContent(data.data);
        }
      })
      .catch((err) => {
        console.error('Error loading About page content from database:', err.message);
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="w-full min-h-[70vh] bg-[#FFFFFF] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#ED2024] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FFFFFF] text-[#000000]">
      {/* 1st Section: About LUMA Banner */}
      <AboutHero data={pageContent?.hero} />

      {/* 2nd Section: Breadcrumb & Story Intro */}
      <AboutIntroSection onNavigateHome={onNavigateHome} data={pageContent?.intro} />

      {/* 3rd Section: The Basics / What Is Red Light Therapy? */}
      <AboutBasicsSection data={pageContent?.basics} />

      {/* Continuous Dark Block in PSD (y=3810..8844 on #0A0A0B) */}
      <div className="w-full bg-[#0A0A0B]">
        {/* 4th Section: The Science / How It Works */}
        <AboutScienceSection data={pageContent?.science} />

        {/* 5th Section: Six Outcomes, One Habit / Benefits */}
        <AboutBenefitsSection data={pageContent?.benefits} />

        {/* 6th Section: Built To Standard / Safety & Tech + Spec Table */}
        <AboutSafetyTechSection data={pageContent?.safety} />
      </div>

      {/* 7th Section: Doctor Advisory + Ready When You Are / Find Your Device */}
      <AboutShopSection onNavigateHome={onNavigateHome} onOpenCart={onOpenCart} data={pageContent?.shopCta} />
    </div>
  );
}
