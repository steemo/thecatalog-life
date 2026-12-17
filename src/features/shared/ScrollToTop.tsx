/**
 * Scroll To Top
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Resets the page scroll to the top whenever the route changes, so that
 *     tapping "next" or "previous" on a catalog day opens the new day at its
 *     beginning instead of staying at the bottom of the old page. Links with a
 *     #hash are left alone so in-page anchors still work.
 */
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Anchor links manage their own scroll position.
    if (hash) return;
    // Instant, not smooth: the reader should land at the top straight away.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
}
