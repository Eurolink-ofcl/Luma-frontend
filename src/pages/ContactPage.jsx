import React, { useState, useEffect } from 'react';
import ContactHero from '../components/contact/ContactHero';
import ContactForm from '../components/contact/ContactForm';
import TrustGuarantees from '../components/TrustGuarantees';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? `${window.location.origin}/api`
    : 'http://localhost:5000/api');

export default function ContactPage({ onNavigateHome }) {
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/pages/contact`)
      .then((res) => (res.ok ? res.json() : null))
      .then((resData) => {
        if (isMounted && resData?.success && resData?.data) {
          setPageContent(resData.data);
        }
      })
      .catch((err) => {
        console.error('Error fetching Contact page content:', err.message);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="w-full bg-[#FFFFFF] text-[#000000] overflow-x-clip">
      {/* 1st Section: Contact Page Hero Banner */}
      <ContactHero data={pageContent?.hero} />

      {/* 2nd Section: Contact Form */}
      <ContactForm data={pageContent?.formSection} />

      {/* 4-Icon Trust & Guarantees Strip */}
      <TrustGuarantees data={pageContent?.trustGuarantees} />
    </div>
  );
}

