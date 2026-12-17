/**
 * Table of Contents - Collapsible Dropdown Navigation
 * Created by: Tiko Abousteit
 * Date: 7 March 2026
 *
 * Description:
 *     Compact collapsible dropdown showing all catalog days.
 *     Only shown on the catalog pages, never on Quran, surah or other pages.
 *     Highlights current day based on scroll position.
 *     Sticky positioning that moves with scroll.
 *     Responsive: dropdown on desktop, drawer on mobile.
 *     Works on both CatalogPage (scroll) and CatalogEntryPage (navigate).
 */

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, Menu, X, Home, ChevronDown } from 'lucide-react';
import { useText, useDirection } from '@/lib/store';
import { getCatalogCards } from '@/data/catalog';
import { useNavigate, useLocation, useParams } from 'react-router-dom';

export default function TableOfContents() {
  const [currentDay, setCurrentDay] = useState<number | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const direction = useDirection();
  const navigate = useNavigate();
  const location = useLocation();
  const { slug } = useParams<{ slug: string }>();
  const catalogCards = getCatalogCards();
  const rafRef = useRef<number | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Determine if we're on CatalogPage or CatalogEntryPage
  const isCatalogPage = location.pathname === '/catalog';
  const isCatalogEntryPage = location.pathname.startsWith('/catalog/') && slug;
  // The last day number, so "Day 27 of 30" stays correct as days are added.
  const totalDays = Math.max(0, ...catalogCards.map((c) => c.day));
  // Start fresh on the catalog list so a day from an earlier visit is not shown.
  useEffect(() => {
    if (isCatalogPage) setCurrentDay(null);
  }, [isCatalogPage]);

  // Set current day based on page type
  useEffect(() => {
    if (isCatalogEntryPage && slug) {
      const entry = catalogCards.find(c => c.slug === slug);
      if (entry) {
        setCurrentDay(entry.day);
      }
    }
  }, [slug, isCatalogEntryPage, catalogCards]);

  const tocLabel = useText({ ar: 'جدول المحتويات', en: 'Table of Contents', ur: 'فہرست', fr: 'Table des matières', es: 'Índice' });
  const backToTopLabel = useText({ ar: 'العودة للأعلى', en: 'Back to Top', ur: 'اوپر جائیں', fr: 'Retour en haut', es: 'Volver arriba' });
  const homeLabel = useText({ ar: 'الرئيسية', en: 'Home', ur: 'ہوم', fr: 'Accueil', es: 'Inicio' });
  const dayLabel = useText({ arabic: 'اليوم', english: 'Day', ur: 'دن', fr: 'Jour', es: 'Día' });
  const teaserLabel = useText({ arabic: 'تشويق', english: 'Teaser', ur: 'تعارف', fr: 'Introduction', es: 'Introducción' });
  const ofLabel = useText({ arabic: 'من', english: 'of', ur: 'از', fr: 'sur', es: 'de' });

  // Track scroll position to highlight current day (only on CatalogPage)
  useEffect(() => {
    if (!isCatalogPage) return;

    const handleScroll = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(() => {
        const entries = catalogCards.filter((c) => c.day !== 0);

        for (let i = entries.length - 1; i >= 0; i--) {
          const element = document.getElementById(`day-${entries[i].day}`);
          if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 200) {
              setCurrentDay(entries[i].day);
              break;
            }
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [catalogCards, isCatalogPage]);

  const handleDayClick = (day: number) => {
    if (isCatalogPage) {
      scrollToDay(day);
    } else {
      const entry = catalogCards.find(c => c.day === day);
      if (entry) {
        navigate(`/catalog/${entry.slug}`);
        setIsOpen(false);
        setIsDropdownOpen(false);
      }
    }
  };

  const scrollToDay = (day: number) => {
    const element = document.getElementById(`day-${day}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsOpen(false);
      setIsDropdownOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  const goHome = () => {
    navigate('/');
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  // Desktop Dropdown (Compact)
  const DesktopDropdown = () => (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`hidden lg:block fixed top-32 ${
        direction === 'rtl' ? 'left-6' : 'right-6'
      } z-40`}
      ref={dropdownRef}
    >
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full px-6 py-4 flex items-center justify-between bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold hover:from-primary-600 hover:to-primary-700 transition-all"
        >
          <div className="flex items-center gap-3">
            <span className="text-sm">
              {currentDay === 0 ? teaserLabel : currentDay ? `${dayLabel} ${currentDay}` : tocLabel}
            </span>
            {currentDay && currentDay !== 0 && (
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                {currentDay} {ofLabel} {totalDays}
              </span>
            )}
          </div>
          <motion.div
            animate={{ rotate: isDropdownOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <ChevronDown className="w-5 h-5" />
          </motion.div>
        </motion.button>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="max-h-96 overflow-y-auto bg-white dark:bg-slate-800 w-64"
            >
              <motion.button
                whileHover={{ x: direction === 'rtl' ? -4 : 4 }}
                onClick={() => {
                  goHome();
                  setIsDropdownOpen(false);
                }}
                className="w-full px-6 py-3 text-left text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2 border-b border-slate-200 dark:border-slate-700"
              >
                <Home className="w-4 h-4" />
                {homeLabel}
              </motion.button>

              <motion.button
                whileHover={{ x: direction === 'rtl' ? -4 : 4 }}
                onClick={() => {
                  scrollToTop();
                  setIsDropdownOpen(false);
                }}
                className="w-full px-6 py-3 text-left text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors flex items-center gap-2 border-b border-slate-200 dark:border-slate-700"
              >
                <ChevronUp className="w-4 h-4" />
                {backToTopLabel}
              </motion.button>

              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {catalogCards.map((entry) => (
                  <motion.button
                    key={entry.id}
                    whileHover={{ x: direction === 'rtl' ? -4 : 4 }}
                    onClick={() => {
                      handleDayClick(entry.day);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-6 py-3 text-sm font-medium transition-all text-left ${
                      currentDay === entry.day
                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 border-l-4 border-primary-500'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>
                        {entry.day === 0 ? teaserLabel : `${dayLabel} ${entry.day}`}
                      </span>
                      {currentDay === entry.day && (
                        <motion.div
                          layoutId="indicator"
                          className="w-2 h-2 rounded-full bg-primary-500"
                        />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );

  // Mobile Floating Button + Drawer
  const MobileDrawer = () => (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 lg:hidden w-14 h-14 rounded-full bg-primary-500 hover:bg-primary-600 text-white shadow-lg flex items-center justify-center z-40 transition-colors"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="menu"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <Menu className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20 }}
            className="fixed right-0 top-0 bottom-0 w-80 bg-white dark:bg-slate-800 shadow-2xl z-40 overflow-y-auto"
          >
            <div className="sticky top-0 px-6 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white flex items-center justify-between">
              <h3 className="font-bold text-lg">{tocLabel}</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 space-y-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={goHome}
                className="w-full px-4 py-3 rounded-xl bg-accent-500 hover:bg-accent-600 text-white font-bold transition-colors flex items-center justify-center gap-2 mb-2"
              >
                <Home className="w-5 h-5" />
                {homeLabel}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToTop}
                className="w-full px-4 py-3 rounded-xl bg-primary-500 hover:bg-primary-600 text-white font-bold transition-colors flex items-center justify-center gap-2 mb-4"
              >
                <ChevronUp className="w-5 h-5" />
                {backToTopLabel}
              </motion.button>

              <div className="space-y-1">
                {catalogCards.map((entry) => (
                  <motion.button
                    key={entry.id}
                    whileHover={{ x: 4 }}
                    onClick={() => {
                      handleDayClick(entry.day);
                      setIsOpen(false);
                    }}
                    className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-all text-left ${
                      currentDay === entry.day
                        ? 'bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>
                        {entry.day === 0 ? teaserLabel : `${dayLabel} ${entry.day}`}
                      </span>
                      {currentDay === entry.day && (
                        <motion.div
                          layoutId="mobile-indicator"
                          className="w-2 h-2 rounded-full bg-primary-500"
                        />
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  // The contents list belongs to the catalog only. Layout mounts this on every
  // route, so it must hide itself elsewhere (for example on surah pages).
  if (!isCatalogPage && !isCatalogEntryPage) return null;
  return (
    <>
      <DesktopDropdown />
      <MobileDrawer />
    </>
  );
}
