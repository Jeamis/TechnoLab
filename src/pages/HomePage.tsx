import {ArrowRight, BookOpen, Check, Pause, Play} from 'lucide-react';
import {useRef, useState} from 'react';
import {ContactFormCard} from '../components/ContactFormCard';
import {BLOG_ARTICLES, countArticleWords} from '../data/blogArticles';
import {
  ABOUT_PILLARS,
  CLIENT_SECTORS,
  HERO_VIDEO_URL,
  KEY_METRICS,
  LEGACY_IMAGES,
  PARTNER_BRANDS,
  SERVICE_OFFERINGS,
  SOLUTION_DOMAINS,
} from '../data/siteData';

interface HomePageProps {
  onNavigate: (path: string, hash?: string) => void;
}

const BLOG_CARD_IMAGES = [
  LEGACY_IMAGES.clinicalTubes,
  LEGACY_IMAGES.metrologyComparator,
  LEGACY_IMAGES.pharmaMortar,
];

export function HomePage({onNavigate}: HomePageProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  const toggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setIsPlaying(true);
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div>
      {/* 1. LUMINOUS HUMAN HERO WITH LIVE VIDEO */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-blue-600 mb-3">
                TechnoLab Tunisie · Partenaire de vos laboratoires
              </p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
                Des solutions fiables, humaines et à la pointe pour vos{' '}
                <span className="text-blue-600">laboratoires</span>.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed">
                Depuis plus de 25 ans, nos équipes accompagnent au quotidien les hôpitaux, laboratoires privés, industries pharmaceutiques, agroalimentaires et universités en Tunisie avec les technologies Beckman Coulter, METTLER TOLEDO, SCIEX et Immunotech CZ.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/', '#solutions')}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap shrink-0 shadow-sm"
                >
                  <span>Découvrir nos solutions</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Parler à un ingénieur</span>
                </button>
              </div>
            </div>

            {/* Right Unobstructed Video Showcase */}
            <div className="lg:col-span-6 flex">
              <div className="relative w-full min-h-[280px] sm:min-h-[360px] lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100 shadow-sm">
                {!videoFailed ? (
                  <video
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    src={HERO_VIDEO_URL}
                    autoPlay
                    muted
                    loop
                    playsInline
                    onError={() => setVideoFailed(true)}
                  />
                ) : (
                  <img
                    src={LEGACY_IMAGES.turnkeyLab}
                    alt="Laboratoire équipé par TechnoLab en Tunisie"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}

                {/* Subtle bottom-left caption bar with Play/Pause affordance */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-slate-950/75 via-slate-950/35 to-transparent flex items-center justify-between gap-4">
                  <span className="text-xs sm:text-sm font-medium text-white">
                    Systèmes de biologie clinique &amp; contrôle analytique en action
                  </span>
                  {!videoFailed && (
                    <button
                      type="button"
                      onClick={toggleVideo}
                      aria-label={isPlaying ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
                      className="w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center transition-colors shrink-0"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Vibrant Full-Width 4-Column Proof Strip */}
        <div className="bg-blue-600 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-blue-500">
            {KEY_METRICS.map((metric) => (
              <div key={metric.label} className="py-5 px-4 first:pl-0">
                <div className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-white">
                  {metric.value}
                </div>
                <div className="text-xs sm:text-sm text-blue-100 mt-0.5">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. NOS CLIENTS (9 SECTORS) */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-xl p-8 shadow-sm">
              <p className="text-xs font-semibold text-amber-300 mb-2">
                Proximité terrain
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold leading-snug">
                Nous avons le privilège de collaborer avec des clients d’exception.
              </h2>
              <p className="mt-4 text-sm text-blue-100 leading-relaxed">
                Des plateaux hospitaliers publics aux unités industrielles certifiées à l’export, nous restons à vos côtés bien après l’installation.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="mt-7 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-blue-700 bg-white hover:bg-blue-50 rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Voir nos services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CLIENT_SECTORS.map((sector) => (
                <div
                  key={sector.id}
                  className="bg-white border border-slate-200 hover:border-blue-300 rounded-xl p-5 transition-colors"
                >
                  <h3 className="text-sm font-bold text-slate-900 leading-snug">
                    {sector.name}
                  </h3>
                  <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                    {sector.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. QUI SOMMES-NOUS (EXPERTISE · VISION · MISSION) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">
                Qui sommes-nous
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Une équipe passionnée, proche de vos réalités de laboratoire.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
            >
              <span>Découvrir notre accompagnement</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ABOUT_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`rounded-xl p-7 border transition-colors ${
                  idx === 1
                    ? 'bg-amber-50/60 border-amber-200'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <h3 className="text-xl font-bold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 pt-8 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-xs font-semibold text-slate-500">
              Nos partenaires mondiaux représentés en Tunisie
            </span>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              {PARTNER_BRANDS.map((brand) => (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onNavigate('/partenaires')}
                  className="text-sm font-bold tracking-tight text-slate-800 hover:text-blue-600 transition-colors"
                >
                  {brand.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. NOS SOLUTIONS / PÔLES TECHNOLOGIQUES AVEC PHOTOS RÉELLES */}
      <section id="solutions" className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold text-blue-600 mb-2">
              Nos domaines d’intervention
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              Des équipements adaptés à chaque paillasse, de la biologie clinique à la recherche.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SOLUTION_DOMAINS.map((domain) => (
              <article
                key={domain.id}
                id={domain.id}
                className="group bg-white border border-slate-200 hover:border-blue-300 rounded-xl overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="aspect-[16/9] overflow-hidden bg-slate-100 border-b border-slate-200">
                    <img
                      src={domain.image}
                      alt={domain.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  <div className="p-7 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 mb-3">
                      <span className="font-semibold text-blue-600">
                        {domain.partnerBrand}
                      </span>
                      <span className="font-mono">{domain.standards}</span>
                    </div>

                    <h3 className="text-xl font-bold text-slate-900">
                      {domain.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {domain.summary}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-5 border-t border-slate-100">
                      {domain.equipmentList.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-snug"
                        >
                          <Check
                            className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-7 sm:px-8 pb-7 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('/contact')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <span>Demander conseil pour ce secteur</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. L'EXPERTISE TECHNOLAB (SUPPORTS · CLÉS EN MAIN · FORMATIONS) */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-sm font-semibold text-blue-600 mb-2">
              L’expertise humaine TechnoLab
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              À vos côtés de la conception jusqu’à la formation de vos équipes.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_OFFERINGS.map((service, idx) => (
              <div
                key={service.id}
                className={`group rounded-xl overflow-hidden flex flex-col justify-between border transition-colors ${
                  idx === 0
                    ? 'bg-blue-600 text-white border-blue-600'
                    : idx === 2
                    ? 'bg-amber-50/70 text-slate-900 border-amber-200'
                    : 'bg-slate-50 text-slate-900 border-slate-200'
                }`}
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-slate-200">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="text-xl font-bold">{service.title}</h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        idx === 0 ? 'text-blue-100' : 'text-slate-600'
                      }`}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="px-7 pb-6 pt-4 border-t border-current/10">
                  <button
                    type="button"
                    onClick={() => onNavigate('/services')}
                    className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                      idx === 0
                        ? 'text-white hover:text-blue-100'
                        : 'text-blue-600 hover:text-blue-700'
                    }`}
                  >
                    <span>Découvrir plus</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. BLOG & DOSSIERS SEO PREVIEW */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-blue-600 mb-2">
                Nos guides pratiques &amp; actualités
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
                Ressources et retours d’expérience pour vos laboratoires.
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/blog')}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-4 h-4 text-blue-600" aria-hidden="true" />
              <span>Voir les 5 articles du blog</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-blue-300 transition-colors"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-slate-100 border-b border-slate-100">
                    <img
                      src={BLOG_CARD_IMAGES[idx] ?? LEGACY_IMAGES.turnkeyLab}
                      alt={article.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span className="font-semibold text-blue-600">
                        {article.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {countArticleWords(article)} mots
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTimeMinutes} min</span>
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-slate-900 leading-snug">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/blog/${article.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700"
                  >
                    <span>Lire l’article complet</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT RAPIDE AVEC COULEURS TECHNOLAB (BLEU & AMBRE) */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-amber-300 mb-2">
                Contactez-nous
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                Nos produits vous intéressent ? Laissez-nous un mot.
              </h2>
              <p className="mt-4 text-sm sm:text-base text-blue-100 leading-relaxed">
                Que ce soit pour un renouvellement d’automate, un projet de laboratoire clé en main ou une demande de démonstration, notre équipe basée à El Menzah 5 vous répond avec plaisir.
              </p>

              <div className="mt-8 pt-8 border-t border-white/20 space-y-3 text-sm text-blue-50">
                <div>
                  <span className="text-blue-200 block text-xs">Adresse</span>
                  <span>10, Rue des Ottomans, 2091 — 2037 El Menzah 5, Tunis</span>
                </div>
                <div>
                  <span className="text-blue-200 block text-xs">Téléphone</span>
                  <span className="font-mono tabular-nums font-semibold">+216 71 766 745</span>
                </div>
                <div>
                  <span className="text-blue-200 block text-xs">Email</span>
                  <span>contact@technolab.com.tn</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactFormCard compact />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
