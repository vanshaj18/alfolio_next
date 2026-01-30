'use client';

import { useEffect } from 'react';
import { siteConfig } from '@/lib/config';

export default function Scripts() {
  useEffect(() => {
    // Only load scripts after page is interactive
    if (typeof window === 'undefined') return;

    const loadScript = (src: string, integrity?: string, defer = false, async = false): Promise<void> => {
      return new Promise((resolve, reject) => {
        if (src.includes('jquery') && (window as any).jQuery) {
          resolve();
          return;
        }
        
        const scriptEl = document.createElement('script');
        scriptEl.src = src;
        if (integrity) {
          scriptEl.integrity = integrity;
          scriptEl.crossOrigin = 'anonymous';
        }
        scriptEl.defer = defer;
        scriptEl.async = async;
        scriptEl.onload = () => resolve();
        scriptEl.onerror = () => reject(new Error(`Failed to load script: ${src}`));
        document.body.appendChild(scriptEl);
      });
    };

    // Use requestIdleCallback for non-critical scripts
    const scheduleLoad = (callback: () => void) => {
      if ('requestIdleCallback' in window) {
        requestIdleCallback(callback, { timeout: 2000 });
      } else {
        setTimeout(callback, 1);
      }
    };

    // Load critical scripts immediately
    loadScript(
      'https://cdn.jsdelivr.net/npm/jquery@3.6.0/dist/jquery.min.js',
      'sha256-/xUj+3OJU5yExlq6GSYGSHk7tPXikynS7ogEvDej/m4='
    ).then(() => {
      return loadScript(
        'https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.2/dist/umd/popper.min.js',
        'sha256-l/1pMF/+J4TThfgARS6KwWrk/egwuVvhRzfLAMQ6Ds4='
      );
    }).then(() => {
      return loadScript(
        'https://cdn.jsdelivr.net/npm/bootstrap@4.6.1/dist/js/bootstrap.min.js',
        'sha256-SyTu6CwrfOhaznYZPoolVw2rxoY7lKYKQvqbtqN93HI='
      );
    }).then(() => {
      return loadScript(
        'https://cdn.jsdelivr.net/npm/mdbootstrap@4.20.0/js/mdb.min.js',
        'sha256-NdbiivsvWt7VYCt6hYNT3h/th9vSTL4EDWeGs5SN3DA='
      );
    }).then(() => {
      loadScript('/assets/js/common.js');
      
      if (siteConfig.enable_masonry) {
        scheduleLoad(() => {
          loadScript(
            'https://cdn.jsdelivr.net/npm/masonry-layout@4.2.2/dist/masonry.pkgd.min.js',
            'sha256-Nn1q/fx0H7SNLZMQ5Hw5JLaTRZp0yILA/FRexe19VdI=',
            true,
            true
          );
          loadScript('https://cdn.jsdelivr.net/npm/imagesloaded@4/imagesloaded.pkgd.min.js', undefined, true, true);
          setTimeout(() => loadScript('/assets/js/mansory.js'), 100);
        });
      }
      
      if (siteConfig.enable_medium_zoom) {
        scheduleLoad(() => {
          loadScript(
            'https://cdn.jsdelivr.net/npm/medium-zoom@1.0.6/dist/medium-zoom.min.js',
            'sha256-EdPgYcPk/IIrw7FYeuJQexva49pVRZNmt3LculEr7zM=',
            true,
            true
          );
          setTimeout(() => loadScript('/assets/js/zoom.js'), 100);
        });
      }
    }).catch((error) => {
      console.error('Error loading scripts:', error);
    });

    // Load MathJax (can be deferred)
    if (siteConfig.enable_math) {
      scheduleLoad(() => {
        const mathJaxConfig = document.createElement('script');
        mathJaxConfig.type = 'text/javascript';
        mathJaxConfig.innerHTML = `
          window.MathJax = {
            tex: {
              tags: 'ams'
            }
          };
        `;
        document.head.appendChild(mathJaxConfig);

        const mathJaxScript = document.createElement('script');
        mathJaxScript.type = 'text/javascript';
        mathJaxScript.id = 'MathJax-script';
        mathJaxScript.src = 'https://cdn.jsdelivr.net/npm/mathjax@3.2.0/es5/tex-mml-chtml.js';
        mathJaxScript.defer = true;
        document.head.appendChild(mathJaxScript);
      });
    }

    // Load theme scripts (can be deferred)
    if (siteConfig.enable_darkmode) {
      scheduleLoad(() => {
        const themeScript = document.createElement('script');
        themeScript.src = '/assets/js/theme.js';
        themeScript.defer = true;
        document.body.appendChild(themeScript);

        const darkModeScript = document.createElement('script');
        darkModeScript.src = '/assets/js/dark_mode.js';
        darkModeScript.defer = true;
        document.body.appendChild(darkModeScript);
      });
    }
  }, []);

  return null;
}
