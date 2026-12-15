import React, { useState, useEffect } from 'react';
import LumaGlowDetailSection from '../components/products/LumaGlowDetailSection';
import ProductDetailBenefitSection from '../components/products/ProductDetailBenefitSection';
import ProductDetailSpecsSection from '../components/products/ProductDetailSpecsSection';
import LumaGlowDeviceFinderSection from '../components/products/LumaGlowDeviceFinderSection';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? `${window.location.origin}/api`
    : 'http://localhost:5000/api');

export default function LumaGlowPage({ onOpenCart, onOpenCheckout, onNavigateHome, onNavigateProduct }) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    let isMounted = true;
    fetch(`${API_BASE_URL}/products/luma-glow`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (isMounted && data?.success && data?.data) {
          setProduct(data.data);
        }
      })
      .catch((err) => {
        console.warn('Notice: Loading offline fallback for LUMA GLOW:', err.message);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div
      style={{ '--u': 'calc(100vw / 3840)' }}
      className="w-full bg-[#FFFFFF] text-[#000000] overflow-x-clip font-['Manrope']"
    >
      {/* Spacer to cleanly offset fixed navbar (transparent / white to remove dark bar) */}
      <div className="w-full h-[96px] sm:h-[100px] lg:h-[calc(260*var(--u))]" />

      {/* 1st Main Section: GLOW SECTION (PSD canvas y=436..2106) */}
      <LumaGlowDetailSection product={product} onOpenCart={onOpenCart} onBuyNow={onOpenCheckout} />

      {/* 2nd Main Section: 3 BENEFIT SECTION */}
      <ProductDetailBenefitSection product={product} />

      {/* 3rd Main Section: GLOW SPEC SECTION / TABLE */}
      <ProductDetailSpecsSection product={product} />

      {/* 4th Main Section: FIND YOUR DEVICE SECTION (PSD canvas y=5450..6984) */}
      <LumaGlowDeviceFinderSection
        currentProductId="luma-glow"
        onNavigateHome={onNavigateHome}
        onNavigateProduct={onNavigateProduct}
        onOpenCart={onOpenCart}
      />
    </div>
  );
}
