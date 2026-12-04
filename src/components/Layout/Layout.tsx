import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { useElementHeight } from '../../hooks/useElementHeight';
import { useHashNavigation, useResetScrollOnNavigate } from '../../utils/scroll';
import Footer from './Footer';
import Header from './Header';
import ScrollToTop from './ScrollToTop';

const Layout = ({ children, pagename = 'Home' }: { children?: ReactNode; pagename?: string }) => {
  const [footerRef, footerHeight] = useElementHeight<HTMLDivElement>();

  // Reset to the top on every route change
  useResetScrollOnNavigate();

  // Scroll to the URL hash (with header offset) on route or hash change
  useHashNavigation();

  useEffect(() => {
    document.title = `Nine Lives Ikigai - ${pagename}`;
  }, [pagename]);

  return (
    <>
      {/* .main-container is position: relative, which the footer's
          position: absolute; bottom: 0 resolves against. */}
      <div className="main-container">
        <div id="section-top" className="main-content">
          <Header />

          {children}

          <ScrollToTop />

          <Footer ref={footerRef} />
        </div>
      </div>

      {/* The footer is out of normal flow, so this rule reserves its measured
          content height below the content. It is a stylesheet rule, not an
          inline style on #section-top. */}
      {footerHeight > 0 && (
        <style id="footer-padding-style">{`#section-top { padding-bottom: ${footerHeight}px; }`}</style>
      )}
    </>
  );
};

export default Layout;
