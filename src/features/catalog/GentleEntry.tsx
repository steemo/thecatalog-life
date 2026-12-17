/**
 * Gentle Entry
 * Created by: Tiko Abousteit
 * Date: 17 December 2026
 *
 * Description:
 *     Warm, story-style layout for catalog entries marked theme "gentle"
 *     (the introduction and the days listed with that theme). One idea per card, large readable type,
 *     a reading-progress bar and hand-built SVG illustrations, so a first-time
 *     reader is drawn in rather than faced with a wall of text.
 *     Other entries keep the standard layout.
 */
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import type { ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Heart,
  Sprout,
  Sun,
  Sparkles,
  Compass,
  MessageCircleHeart,
  type LucideIcon,
} from 'lucide-react';
import { useAppStore, useDirection } from '@/lib/store';
import type { BilingualText, CatalogEntry } from '@/types/catalog';
import WelcomeIllustration from './illustrations/WelcomeIllustration';
import SeedIllustration from './illustrations/SeedIllustration';
import RootsIllustration from './illustrations/RootsIllustration';
import BranchIllustration from './illustrations/BranchIllustration';
import PillarsIllustration from './illustrations/PillarsIllustration';
import KiteIllustration from './illustrations/KiteIllustration';
import PathIllustration from './illustrations/PathIllustration';
import BoatIllustration from './illustrations/BoatIllustration';
import FountainIllustration from './illustrations/FountainIllustration';
import OasisIllustration from './illustrations/OasisIllustration';
import SunPathIllustration from './illustrations/SunPathIllustration';
import RugIllustration from './illustrations/RugIllustration';
import BookIllustration from './illustrations/BookIllustration';
import PondIllustration from './illustrations/PondIllustration';
import LanternIllustration from './illustrations/LanternIllustration';
import DatesIllustration from './illustrations/DatesIllustration';
import TreeIllustration from './illustrations/TreeIllustration';
import StreamIllustration from './illustrations/StreamIllustration';
import WheatIllustration from './illustrations/WheatIllustration';
import CandlesIllustration from './illustrations/CandlesIllustration';
import QuiltIllustration from './illustrations/QuiltIllustration';
import NightSkyIllustration from './illustrations/NightSkyIllustration';
import ClothIllustration from './illustrations/ClothIllustration';
import FenceIllustration from './illustrations/FenceIllustration';
import LensIllustration from './illustrations/LensIllustration';
import TeaIllustration from './illustrations/TeaIllustration';
import SaplingIllustration from './illustrations/SaplingIllustration';
import RainbowIllustration from './illustrations/RainbowIllustration';
import DoorIllustration from './illustrations/DoorIllustration';
import ParadiseIllustration from './illustrations/ParadiseIllustration';
import StonesIllustration from './illustrations/StonesIllustration';
import MoonIllustration from './illustrations/MoonIllustration';

type Lang = 'ar' | 'en' | 'ur' | 'fr' | 'es';

/** Picks text for the active language, falling back to English then Arabic. */
function resolve(text: BilingualText | undefined, lang: Lang): string {
  if (!text) return '';
  const t = text as Record<string, string | undefined>;
  // Entries store Arabic/English under the long keys; other languages use short codes.
  const primary = lang === 'ar' ? t.ar || t.arabic : t[lang];
  return primary || t.en || t.english || t.ar || t.arabic || '';
}

/** Small UI labels for this layout. */
type Label = Record<'ar' | 'en' | 'ur' | 'fr' | 'es', string>;
const LABELS = {
  welcome: { ar: 'أهلاً بك', en: 'Welcome', ur: 'خوش آمدید', fr: 'Bienvenue', es: 'Bienvenido' },
  minutes: { ar: 'دقائق قراءة', en: 'min read', ur: 'منٹ کا مطالعہ', fr: 'min de lecture', es: 'min de lectura' },
  takeaways: { ar: 'خلّي في بالك', en: 'Keep in mind', ur: 'یاد رکھیں', fr: 'À retenir', es: 'Para recordar' },
  oneMinute: { ar: 'جرّب النهاردة', en: 'Try this today', ur: 'آج آزمائیں', fr: "À essayer aujourd'hui", es: 'Prueba esto hoy' },
  next: { ar: 'التالي', en: 'Next', ur: 'اگلا', fr: 'Suivant', es: 'Siguiente' },
  previous: { ar: 'السابق', en: 'Previous', ur: 'پچھلا', fr: 'Précédent', es: 'Anterior' },
  startDay1: { ar: 'ابدأ اليوم الأول', en: 'Start Day 1', ur: 'پہلا دن شروع کریں', fr: 'Commencer le jour 1', es: 'Empezar el día 1' },
  allDays: { ar: 'كل الأيام', en: 'All days', ur: 'تمام دن', fr: 'Tous les jours', es: 'Todos los días' },
} satisfies Record<string, Label>;

const DAY_LABEL: Record<Lang, (n: number) => string> = {
  ar: (n) => `اليوم ${n} من ٣٠`,
  en: (n) => `Day ${n} of 30`,
  ur: (n) => `دن ${n} از 30`,
  fr: (n) => `Jour ${n} sur 30`,
  es: (n) => `Día ${n} de 30`,
};

const pickLabel = (label: Label, lang: Lang) => label[lang] || label.en;

/** Fades a block in as it scrolls into view. Static for reduced-motion users. */
function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

const SECTION_STYLES: Array<{ icon: LucideIcon; tint: string; chip: string }> = [
  {
    icon: Sprout,
    tint: 'bg-emerald-50 border-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800',
    chip: 'bg-emerald-500',
  },
  {
    icon: Heart,
    tint: 'bg-rose-50 border-rose-100 dark:bg-rose-900/20 dark:border-rose-800',
    chip: 'bg-rose-500',
  },
  {
    icon: Compass,
    tint: 'bg-amber-50 border-amber-100 dark:bg-amber-900/20 dark:border-amber-800',
    chip: 'bg-amber-500',
  },
];

const TAKEAWAY_ICONS: LucideIcon[] = [Sparkles, Heart, Sun];

export default function GentleEntry({ entry }: { entry: CatalogEntry }) {
  const lang = useAppStore((s) => s.language) as Lang;
  const direction = useDirection();
  const reduce = useReducedMotion();
  const isRtl = direction === 'rtl';

  // Reading progress bar, smoothed so it does not jitter on scroll.
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });

  const NextIcon = isRtl ? ArrowLeft : ArrowRight;
  const PrevIcon = isRtl ? ArrowRight : ArrowLeft;
  const bodyFont = lang === 'ar' || lang === 'ur' ? 'font-arabic' : '';
  const bodyLeading = lang === 'ar' || lang === 'ur' ? 'leading-[2.1]' : 'leading-8';

  const dayChip =
    entry.day === 0 ? pickLabel(LABELS.welcome, lang) : DAY_LABEL[lang](entry.day);

  const ILLUSTRATIONS = {
    welcome: WelcomeIllustration,
    seed: SeedIllustration,
    roots: RootsIllustration,
    branch: BranchIllustration,
    pillars: PillarsIllustration,
    kite: KiteIllustration,
    path: PathIllustration,
    boat: BoatIllustration,
    fountain: FountainIllustration,
    oasis: OasisIllustration,
    sunpath: SunPathIllustration,
    rug: RugIllustration,
    book: BookIllustration,
    pond: PondIllustration,
    lantern: LanternIllustration,
    dates: DatesIllustration,
    tree: TreeIllustration,
    stream: StreamIllustration,
    wheat: WheatIllustration,
    candles: CandlesIllustration,
    quilt: QuiltIllustration,
    nightsky: NightSkyIllustration,
    cloth: ClothIllustration,
    fence: FenceIllustration,
    lens: LensIllustration,
    tea: TeaIllustration,
    sapling: SaplingIllustration,
    rainbow: RainbowIllustration,
    door: DoorIllustration,
    paradise: ParadiseIllustration,
    stones: StonesIllustration,
  } as const;
  const Illustration = ILLUSTRATIONS[entry.illustration ?? 'welcome'];

  const sections = entry.sections ?? [];
  const takeaways = entry.keyTakeaways ?? [];
  const steps = entry.practicalSteps ?? [];

  return (
    <div className="min-h-screen bg-[#FFFAF2] dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      {/* Reading progress */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 inset-x-0 h-1.5 z-50 bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-500"
        style={{ scaleX: reduce ? scrollYProgress : progress, transformOrigin: isRtl ? '100% 50%' : '0% 50%' }}
      />

      {/* Hero */}
      <header className="relative overflow-hidden bg-gradient-to-b from-amber-100 via-orange-50 to-[#FFFAF2] dark:from-indigo-950 dark:via-slate-900 dark:to-slate-900">
        <div className="container mx-auto px-4 sm:px-6 pt-10 pb-8 max-w-3xl text-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="px-4 py-1.5 rounded-full bg-white/80 dark:bg-white/10 text-amber-800 dark:text-amber-200 text-sm font-semibold shadow-sm">
              {dayChip}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
              <Clock className="w-4 h-4" aria-hidden="true" />
              {entry.metadata.readTime} {pickLabel(LABELS.minutes, lang)}
            </span>
          </motion.div>

          <Illustration className="mx-auto w-full max-w-md h-auto rounded-3xl overflow-hidden" />

          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className={`mt-6 text-4xl sm:text-5xl font-bold leading-tight text-slate-900 dark:text-white ${bodyFont}`}
          >
            {resolve(entry.title, lang)}
          </motion.h1>
          {entry.subtitle && (
            <motion.p
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={`mt-3 text-lg sm:text-xl text-slate-600 dark:text-slate-300 ${bodyFont}`}
            >
              {resolve(entry.subtitle, lang)}
            </motion.p>
          )}
        </div>
      </header>

      <main className={`container mx-auto px-4 sm:px-6 max-w-2xl pb-28 space-y-8 ${bodyFont}`}>
        {/* Hook: the story or opening question */}
        <Reveal>
          <blockquote className="relative rounded-3xl bg-white dark:bg-slate-800 shadow-lg border border-amber-100 dark:border-slate-700 px-7 py-8 sm:px-10">
            <span
              aria-hidden="true"
              className="absolute -top-5 start-8 w-10 h-10 rounded-full bg-amber-400 text-white flex items-center justify-center text-3xl font-serif leading-none pt-2"
            >
              &ldquo;
            </span>
            <p className={`text-xl sm:text-2xl text-slate-800 dark:text-slate-100 ${bodyLeading}`}>
              {resolve(entry.hook, lang)}
            </p>
          </blockquote>
        </Reveal>

        {/* Main idea */}
        <Reveal>
          <div className="rounded-3xl bg-gradient-to-br from-emerald-100 to-teal-100 dark:from-emerald-900/40 dark:to-teal-900/30 border border-emerald-200 dark:border-emerald-800 px-7 py-7 sm:px-10 flex gap-4 items-start">
            <Sprout className="w-8 h-8 shrink-0 mt-1 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
            <p className={`text-lg sm:text-xl font-medium text-emerald-950 dark:text-emerald-50 ${bodyLeading}`}>
              {resolve(entry.mainConcept, lang)}
            </p>
          </div>
        </Reveal>

        {/* One card per idea */}
        {sections.map((section, i) => {
          const style = SECTION_STYLES[i % SECTION_STYLES.length];
          const Icon = style.icon;
          return (
            <Reveal key={section.id}>
              <section className={`rounded-3xl border px-7 py-7 sm:px-10 ${style.tint}`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className={`w-10 h-10 rounded-full ${style.chip} text-white flex items-center justify-center shrink-0`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                    {resolve(section.title, lang)}
                  </h2>
                </div>
                <p className={`text-lg text-slate-700 dark:text-slate-200 whitespace-pre-line ${bodyLeading}`}>
                  {resolve(section.content, lang)}
                </p>
              </section>
            </Reveal>
          );
        })}

        {/* Takeaways as small cards */}
        {takeaways.length > 0 && (
          <Reveal>
            <h2 className="text-center text-2xl font-bold mb-5 text-slate-900 dark:text-white">
              {pickLabel(LABELS.takeaways, lang)}
            </h2>
            <ul className="grid gap-4 sm:grid-cols-3">
              {takeaways.map((t, i) => {
                const Icon = TAKEAWAY_ICONS[i % TAKEAWAY_ICONS.length];
                return (
                  <li
                    key={i}
                    className="rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-sm p-5 text-center"
                  >
                    <Icon className="w-7 h-7 mx-auto mb-3 text-amber-500" aria-hidden="true" />
                    <p className={`text-base font-medium text-slate-800 dark:text-slate-100 ${bodyLeading}`}>
                      {resolve(t, lang)}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        )}

        {/* First step (introduction) */}
        {steps.map((step) => (
          <Reveal key={step.id}>
            <div className="rounded-3xl bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/20 border border-amber-200 dark:border-amber-800 px-7 py-7 sm:px-10 text-center">
              <h2 className="text-2xl font-bold mb-2 text-amber-900 dark:text-amber-100">
                {resolve(step.title, lang)}
              </h2>
              <p className={`text-xl text-amber-950 dark:text-amber-50 ${bodyLeading}`}>
                {resolve(step.action, lang)}
              </p>
            </div>
          </Reveal>
        ))}

        {/* One-minute practice */}
        {entry.dailyAction && (
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white px-7 py-9 sm:px-10 shadow-xl">
              <MoonIllustration className="absolute top-4 end-4 w-20 h-20 opacity-90" />
              <div className="flex items-center gap-2 mb-4 text-amber-200">
                <MessageCircleHeart className="w-6 h-6" aria-hidden="true" />
                <h2 className="text-2xl font-bold">{pickLabel(LABELS.oneMinute, lang)}</h2>
              </div>
              <p className={`text-xl text-indigo-50 whitespace-pre-line pe-16 ${bodyLeading}`}>
                {resolve(entry.dailyAction, lang)}
              </p>
            </div>
          </Reveal>
        )}

        {/* Closing line */}
        {entry.conclusion && (
          <Reveal>
            <p className={`text-center text-xl sm:text-2xl font-medium text-slate-700 dark:text-slate-200 ${bodyLeading}`}>
              <Heart className="inline w-6 h-6 me-2 -mt-1 text-rose-500" aria-hidden="true" />
              {resolve(entry.conclusion, lang)}
            </p>
          </Reveal>
        )}

        {/* Navigation */}
        <nav className="flex items-center justify-between gap-4 pt-6" aria-label="Entry navigation">
          {entry.prevEntry ? (
            <Link
              to={`/catalog/${entry.prevEntry}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <PrevIcon className="w-5 h-5" aria-hidden="true" />
              <span>{pickLabel(LABELS.previous, lang)}</span>
            </Link>
          ) : (
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
            >
              <PrevIcon className="w-5 h-5" aria-hidden="true" />
              <span>{pickLabel(LABELS.allDays, lang)}</span>
            </Link>
          )}
          {entry.nextEntry && (
            <Link
              to={`/catalog/${entry.nextEntry}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-md transition-colors"
            >
              <span>{entry.day === 0 ? pickLabel(LABELS.startDay1, lang) : pickLabel(LABELS.next, lang)}</span>
              <NextIcon className="w-5 h-5" aria-hidden="true" />
            </Link>
          )}
        </nav>
      </main>
    </div>
  );
}
