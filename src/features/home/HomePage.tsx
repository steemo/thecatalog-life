/**
 * Home Page Component - Landing Page
 * Created by: Tiko Abousteit
 * Date: 28 February 2026
 *
 * Description:
 *     Landing page introducing both Quranic Fabric and The Catalog.
 *     Gateway to understanding the dual approach to spiritual growth.
 */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Compass, Heart, Lightbulb, ArrowRight, Layers, Map } from 'lucide-react';
import { useText } from '@/lib/store';
import Head from '../shared/Head';

export default function HomePage() {
  const heroTitle = useText({
    ar: 'رحلة إيمان متكاملة',
    en: 'A Complete Journey of Faith',
    ur: 'ایمان کا مکمل سفر',
    fr: 'Un parcours de foi complet',
    es: 'Un camino de fe completo',
  });

  const heroSubtitle = useText({
    ar: 'رحلتان متكاملتان لفهم دينك وشفاء نفسك',
    en: 'Two complementary journeys to understand your religion and heal your soul',
    ur: 'اپنے دین کو سمجھنے اور اپنی روح کو شفا دینے کے لیے دو مکمل سفر',
    fr: 'Deux parcours complémentaires pour comprendre ta religion et apaiser ton âme',
    es: 'Dos caminos complementarios para entender tu religión y sanar tu alma',
  });

  const fabricTitle = useText({
    ar: 'النسيج القرآني',
    en: 'Quranic Fabric',
    ur: 'قرآنی تانا بانا',
    fr: 'Le Tissu coranique',
    es: 'El Tejido Coránico',
  });

  const fabricTagline = useText({
    ar: 'الشفاء النفسي من خلال السور',
    en: 'Psychological Healing Through Surahs',
    ur: 'سورتوں کے ذریعے نفسیاتی شفا',
    fr: 'Guérison psychologique à travers les sourates',
    es: 'Sanación psicológica a través de las suras',
  });

  const fabricDesc = useText({
    ar: 'كل سورة تعالج قضية نفسية محددة. غوص عميق في مشاكل الحياة مع حلول روحية مستهدفة.',
    en: 'Each Surah addresses a specific psychological issue. Deep dive into life problems with targeted spiritual solutions.',
    ur: 'ہر سورت ایک مخصوص نفسیاتی مسئلے کو حل کرتی ہے۔ زندگی کے مسائل میں گہرائی سے جائیں ہدف شدہ روحانی حل کے ساتھ۔',
    fr: 'Chaque sourate aborde un problème psychologique précis. Plonge dans les difficultés de la vie avec des solutions spirituelles ciblées.',
    es: 'Cada sura aborda un problema psicológico concreto. Profundiza en los desafíos de la vida con soluciones espirituales específicas.',
  });

  const catalogTitle = useText({
    ar: 'الكتالوج',
    en: 'The Catalog',
    ur: 'کیٹلاگ',
    fr: 'The Catalog',
    es: 'The Catalog',
  });

  const catalogTagline = useText({
    ar: '٣٠ يوم تتعرّف فيهم على دينك، بالسرعة اللي تناسبك',
    en: '30 Days to Know Your Faith, at Your Own Pace',
    ur: '30 دن اپنے دین کو جاننے کے لیے، اپنی رفتار سے',
    fr: '30 jours pour connaître ta foi, à ton rythme',
    es: '30 días para conocer tu fe, a tu propio ritmo',
  });

  const catalogDesc = useText({
    ar: 'افهم دينك بلطف وبكلام واضح، بخطوة صغيرة كل يوم.',
    en: 'Understand your faith with kindness and clear words, one small step a day.',
    ur: 'اپنے دین کو نرمی اور آسان الفاظ میں سمجھیں، روزانہ ایک چھوٹے قدم کے ساتھ۔',
    fr: 'Comprends ta foi avec bienveillance et des mots clairs, un petit pas par jour.',
    es: 'Comprende tu fe con amabilidad y palabras claras, un pequeño paso cada día.',
  });

  const whyBothTitle = useText({
    ar: 'لماذا الاثنان معاً؟',
    en: 'Why Both Together?',
    ur: 'دونوں ایک ساتھ کیوں؟',
    fr: 'Pourquoi les deux ensemble ?',
    es: '¿Por qué los dos juntos?',
  });

  const exploreBtn = useText({
    ar: 'استكشف السور',
    en: 'Explore Surahs',
    ur: 'سورتیں دریافت کریں',
    fr: 'Explorer les sourates',
    es: 'Explorar las suras',
  });

  const startJourneyBtn = useText({
    ar: 'ابدأ الرحلة',
    en: 'Start Journey',
    ur: 'سفر شروع کریں',
    fr: 'Commencer le parcours',
    es: 'Comenzar el camino',
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <Head
        config={{
          title: 'The Catalog - 30 Days to Know Your Faith',
          description:
            'Two complementary journeys: Quranic Fabric for psychological healing through Surahs, and The Catalog, a gentle 30-day journey to know your faith at your own pace.',
          keywords: [
            'The Catalog',
            'Islam',
            'spiritual growth',
            'psychological healing',
            'religion',
            'understanding Islam',
            'beginner friendly',
            '30 days',
            'Arabic',
            'English',
          ],
          type: 'website',
        }}
      />

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3Ccircle cx='0' cy='0' r='2'/%3E%3Ccircle cx='60' cy='0' r='2'/%3E%3Ccircle cx='0' cy='60' r='2'/%3E%3Ccircle cx='60' cy='60' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-white/20 backdrop-blur-sm mb-8">
              <Compass className="w-10 h-10" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 font-arabic">
              {heroTitle}
            </h1>

            <p className="text-xl sm:text-2xl text-white/90 mb-12 leading-relaxed">
              {heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/surahs"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-primary-700 font-bold hover:bg-white/90 transition-colors shadow-lg"
              >
                <Heart className="w-5 h-5" />
                {exploreBtn}
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/catalog"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/10 backdrop-blur-sm text-white font-bold hover:bg-white/20 transition-colors border-2 border-white/30"
              >
                <BookOpen className="w-5 h-5" />
                {startJourneyBtn}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Two Sections */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {/* Quranic Fabric Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link
              to="/surahs"
              className="block group h-full"
            >
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden h-full border-2 border-transparent group-hover:border-primary-500 dark:group-hover:border-primary-400">
                {/* Card Header */}
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 p-8 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Heart className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold font-arabic">{fabricTitle}</h2>
                      <p className="text-white/80 text-sm mt-1">{fabricTagline}</p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-6">
                    {fabricDesc}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Layers className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {useText({
                          ar: 'عمق عمودي - كل سورة تعالج مشكلة محددة',
                          en: 'Vertical Depth - Each Surah addresses a specific problem',
                          ur: 'عمودی گہرائی - ہر سورت ایک مخصوص مسئلے کو حل کرتی ہے',
                          fr: 'Profondeur verticale : chaque sourate aborde un problème précis',
                          es: 'Profundidad vertical: cada sura aborda un problema concreto',
                        })}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Lightbulb className="w-4 h-4 text-primary-600 dark:text-primary-400" />
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {useText({
                          ar: 'حلول روحية مستهدفة للقلق، الإحباط، الخوف، والمزيد',
                          en: 'Targeted spiritual solutions for anxiety, frustration, fear, and more',
                          ur: 'پریشانی، مایوسی، خوف اور مزید کے لیے ہدف شدہ روحانی حل',
                          fr: 'Des solutions spirituelles ciblées pour l\'anxiété, la frustration, la peur et plus encore',
                          es: 'Soluciones espirituales específicas para la ansiedad, la frustración, el miedo y más',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center text-primary-600 dark:text-primary-400 font-bold group-hover:gap-2 transition-all">
                    <span>{exploreBtn}</span>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* The Catalog Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              to="/catalog"
              className="block group h-full"
            >
              <div className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden h-full border-2 border-transparent group-hover:border-accent-500 dark:group-hover:border-accent-400">
                {/* Card Header */}
                <div className="bg-gradient-to-br from-accent-500 to-accent-600 p-8 text-white">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <BookOpen className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold font-arabic">{catalogTitle}</h2>
                      <p className="text-white/80 text-sm mt-1">{catalogTagline}</p>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-8">
                  <p className="text-slate-600 dark:text-slate-300 text-lg leading-relaxed mb-6">
                    {catalogDesc}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Map className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {useText({
                          ar: 'اتساع أفقي - أساس شامل للدين',
                          en: 'Horizontal Breadth - Comprehensive foundation of religion',
                          ur: 'افقی وسعت - دین کی جامع بنیاد',
                          fr: 'Ampleur horizontale : une base complète de la religion',
                          es: 'Amplitud horizontal: una base completa de la religión',
                        })}
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-accent-100 dark:bg-accent-900/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Lightbulb className="w-4 h-4 text-accent-600 dark:text-accent-400" />
                      </div>
                      <p className="text-slate-700 dark:text-slate-300">
                        {useText({
                          ar: 'أمثلة تقنية عصرية - الصلاة كمحطة شحن، غض البصر كحماية الذاكرة',
                          en: 'Modern tech analogies - Prayer as charging station, lowering gaze as memory protection',
                          ur: 'جدید ٹیکنالوجی کی مثالیں - نماز چارجنگ سٹیشن کے طور پر، نظر نیچی رکھنا میموری کی حفاظت کے طور پر',
                          fr: 'Des analogies modernes : la prière comme borne de recharge, baisser le regard comme protection de la mémoire',
                          es: 'Analogías modernas: la oración como estación de carga, bajar la mirada como protección de la memoria',
                        })}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center text-accent-600 dark:text-accent-400 font-bold group-hover:gap-2 transition-all">
                    <span>{startJourneyBtn}</span>
                    <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        </div>

        {/* Why Both Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-700 rounded-3xl p-8 sm:p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6 font-arabic">
              {whyBothTitle}
            </h2>
            <div className="space-y-4 text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>
                {useText({
                  ar: '🎯 النسيج القرآني = عمق عمودي (حلول مستهدفة لمشاكل محددة)',
                  en: '🎯 Quranic Fabric = Vertical Depth (targeted solutions for specific problems)',
                  ur: '🎯 قرآنی تانا بانا = عمودی گہرائی (مخصوص مسائل کے لیے ہدف شدہ حل)',
                  fr: '🎯 Tissu coranique = profondeur verticale (solutions ciblées pour des problèmes précis)',
                  es: '🎯 Tejido Coránico = profundidad vertical (soluciones específicas para problemas concretos)',
                })}
              </p>
              <p>
                {useText({
                  ar: '📚 الكتالوج = اتساع أفقي (أساس شامل للدين)',
                  en: '📚 The Catalog = Horizontal Breadth (comprehensive foundation of religion)',
                  ur: '📚 کیٹلاگ = افقی وسعت (دین کی جامع بنیاد)',
                  fr: '📚 The Catalog = ampleur horizontale (base complète de la religion)',
                  es: '📚 The Catalog = amplitud horizontal (base completa de la religión)',
                })}
              </p>
              <p className="text-xl font-bold text-primary-600 dark:text-primary-400 pt-4">
                {useText({
                  ar: 'معاً = رحلة إيمان متكاملة',
                  en: 'Together = A Complete Journey of Faith',
                  ur: 'ایک ساتھ = ایمان کا مکمل سفر',
                  fr: 'Ensemble = un parcours de foi complet',
                  es: 'Juntos = un camino de fe completo',
                })}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Built on Scholarship Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 max-w-5xl mx-auto"
        >
          <div className="bg-gradient-to-r from-primary-600 via-primary-700 to-primary-800 rounded-3xl p-8 sm:p-12 text-white overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3Ccircle cx='0' cy='0' r='2'/%3E%3Ccircle cx='60' cy='0' r='2'/%3E%3Ccircle cx='0' cy='60' r='2'/%3E%3Ccircle cx='60' cy='60' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
                className="absolute inset-0"
              />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-center gap-3 mb-6">
                <span className="text-4xl">🏛️</span>
                <h3 className="text-3xl sm:text-4xl font-bold font-arabic">
                  {useText({
                    ar: 'مبني على أساس علمي',
                    en: 'Built on Scholarship',
                    ur: 'علمی بنیاد پر تعمیر شدہ',
                    fr: 'Fondé sur le savoir',
                    es: 'Basado en el conocimiento académico',
                  })}
                </h3>
              </div>

              <p className="text-lg text-white/90 mb-8 text-center max-w-3xl mx-auto">
                {useText({
                  ar: 'الكتالوج ليس من اختراعنا - إنه مبني على أساس متين من العلماء والباحثين. كل يوم مدعوم بمصادر موثوقة من الدين الإسلامي، علم النفس، الطب، والاجتماع.',
                  en: 'The Catalog is not our invention - it\'s built on a solid foundation of scholars and researchers. Every day is backed by credible sources from Islamic theology, psychology, medicine, and sociology.',
                  ur: 'کیٹلاگ ہماری ایجاد نہیں ہے - یہ علماء اور محققین کی مضبوط بنیاد پر تعمیر شدہ ہے۔ ہر دن اسلامی الہیات، نفسیات، طب اور سماجیات سے قابل اعتماد ذرائع سے تائید یافتہ ہے۔',
                  fr: 'The Catalog n\'est pas notre invention : il repose sur de solides bases posées par des savants et des chercheurs. Chaque jour s\'appuie sur des sources fiables en théologie islamique, psychologie, médecine et sociologie.',
                  es: 'The Catalog no es invento nuestro: se apoya en una base sólida de eruditos e investigadores. Cada día se respalda en fuentes fiables de teología islámica, psicología, medicina y sociología.',
                })}
              </p>

              {/* Category Icons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: '📖', label: useText({ ar: 'الدين', en: 'Islamic', ur: 'اسلامی', fr: 'Islamique', es: 'Islámico' }) },
                  { icon: '🧠', label: useText({ ar: 'النفس', en: 'Psychology', ur: 'نفسیات', fr: 'Psychologie', es: 'Psicología' }) },
                  { icon: '⚕️', label: useText({ ar: 'الطب', en: 'Medical', ur: 'طبی', fr: 'Médical', es: 'Médico' }) },
                  { icon: '👥', label: useText({ ar: 'الاجتماع', en: 'Sociology', ur: 'سماجیات', fr: 'Sociologie', es: 'Sociología' }) },
                ].map((category, idx) => (
                  <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center">
                    <div className="text-3xl mb-2">{category.icon}</div>
                    <p className="text-sm font-medium">{category.label}</p>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="flex justify-center">
                <Link
                  to="/sources"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-white text-primary-700 font-bold hover:bg-white/90 transition-colors shadow-lg"
                >
                  {useText({ ar: 'اطلع على المصادر', en: 'View Sources', ur: 'ذرائع دیکھیں', fr: 'Voir les sources', es: 'Ver las fuentes' })}
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
