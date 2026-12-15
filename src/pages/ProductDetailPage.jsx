import React, { useState, useEffect } from 'react';
import ProductDetailHeroSection from '../components/products/ProductDetailHeroSection';
import ProductDetailBenefitSection from '../components/products/ProductDetailBenefitSection';
import ProductDetailSpecsSection from '../components/products/ProductDetailSpecsSection';
import LumaSeriesCompareSection from '../components/products/LumaSeriesCompareSection';
import LumaGlowDeviceFinderSection from '../components/products/LumaGlowDeviceFinderSection';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
    ? `${window.location.origin}/api`
    : 'http://localhost:5000/api');

export default function ProductDetailPage({
  slug = 'luma-nova',
  onOpenCart,
  onOpenCheckout,
  onNavigateHome,
  onNavigateProduct,
}) {
  const [product, setProduct] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setProduct(null);

    // Scroll to top when slug changes
    window.scrollTo({ top: 0, behavior: 'smooth' });

    fetch(`${API_BASE_URL}/products/${slug}`)
      .then((res) => {
        if (!res.ok) throw new Error(`Product '${slug}' not found`);
        return res.json();
      })
      .then((data) => {
        if (!isMounted) return;
        if (data && data.success && data.data) {
          setProduct(data.data);
        }
      })
      .catch((err) => {
        if (!isMounted) return;
        console.error('Error loading product data:', err.message);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  return (
    <div
      style={{ '--u': 'calc(100vw / 3840)' }}
      className="w-full bg-[#FFFFFF] text-[#000000] overflow-x-clip font-['Manrope']"
    >
      {/* Spacer to cleanly offset fixed navbar (transparent to blend with page) */}
      <div className="w-full h-[96px] sm:h-[100px] lg:h-[calc(260*var(--u))]" />

      {/* 1st Main Section: HERO SECTION */}
      <ProductDetailHeroSection
        product={product}
        onOpenCart={onOpenCart}
        onBuyNow={onOpenCheckout}
      />

      {/* 2nd Main Section: 3 BENEFIT CARDS */}
      <ProductDetailBenefitSection product={product} />

      {/* 3rd Main Section: SPECIFICATIONS TABLE */}
      <ProductDetailSpecsSection product={product} />

      {/* 4th Main Section: LUMA SERIES SPECIFICATIONS TABLE */}
      <LumaSeriesCompareSection currentProductId={product?.slug || slug} />

      {/* 5th Main Section: FIND YOUR DEVICE SECTION */}
      <LumaGlowDeviceFinderSection
        currentProductId={product?.slug || slug}
        onNavigateHome={onNavigateHome}
        onNavigateProduct={onNavigateProduct}
        onOpenCart={onOpenCart}
      />
    </div>
  );
}

