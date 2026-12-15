import React, { useState, useEffect } from 'react';
import ProductsHero from '../components/products/ProductsHero';
import ProductsCatalogSection from '../components/products/ProductsCatalogSection';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? `${window.location.origin}/api`
    : 'http://localhost:5000/api');

export default function ProductsPage({ onNavigateHome, onOpenCart, onNavigate }) {
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/pages/products`)
      .then((res) => (res.ok ? res.json() : null))
      .then((resData) => {
        if (isMounted && resData?.success && resData?.data) {
          setPageContent(resData.data);
        }
      })
      .catch((err) => {
        console.error('Error fetching Products page content:', err.message);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="w-full bg-[#FFFFFF] text-[#000000]">
      {/* 1st Section: LUMA Products Banner */}
      <ProductsHero data={pageContent?.hero} />

      {/* 2nd Section: Breadcrumb, Filter Pills & Alternating Product Rows */}
      <ProductsCatalogSection
        onNavigateHome={onNavigateHome}
        onOpenCart={onOpenCart}
        onNavigate={onNavigate}
      />
    </div>
  );
}
