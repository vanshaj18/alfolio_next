'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/lib/config';

export default function GoogleAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    // Check if analytics is enabled and ID is provided
    const gaId = siteConfig.google_analytics || process.env.NEXT_PUBLIC_GA_ID;
    const isEnabled = siteConfig.enable_google_analytics || !!process.env.NEXT_PUBLIC_GA_ID;
    
    if (!isEnabled || !gaId) {
      return;
    }

    // Load gtag.js script
    const script1 = document.createElement('script');
    script1.async = true;
    script1.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script1);

    // Initialize dataLayer and gtag
    const script2 = document.createElement('script');
    script2.innerHTML = `
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', '${gaId}', {
        page_path: window.location.pathname,
      });
    `;
    document.head.appendChild(script2);

    // Cleanup function
    return () => {
      // Scripts will remain but that's fine for analytics
    };
  }, []);

  // Track page views on route changes
  useEffect(() => {
    const gaId = siteConfig.google_analytics || process.env.NEXT_PUBLIC_GA_ID;
    const isEnabled = siteConfig.enable_google_analytics || !!process.env.NEXT_PUBLIC_GA_ID;
    
    if (!isEnabled || !gaId) {
      return;
    }
    
    // Track page view when pathname changes
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', gaId, {
        page_path: pathname,
      });
    }
  }, [pathname]);

  return null;
}
