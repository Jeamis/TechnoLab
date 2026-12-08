import {ArrowLeft, ArrowRight, ChevronDown, Search} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  BLOG_ARTICLES,
  type BlogArticle,
  countArticleWords,
} from '../data/blogArticles';
import {LEGACY_IMAGES} from '../data/siteData';

interface BlogPageProps {
  selectedSlug?: string;
  onNavigate: (path: string, hash?: string) => void;
}

const CATEGORIES = [
  'Tous',
  'Biologie Clinique',
  'Métrologie & Pesage',
  'Industrie Pharma',
  'Spectrométrie & R&D',
  'Ingénierie Laboratoire',
];

const ARTICLE_IMAGES: Record<string, string> = {
  'automatisation-laboratoire-biologie-clinique-tunisie': LEGACY_IMAGES.clinicalTubes,
  'metrologie-pesage-laboratoire-etalonnage-iso-17025-tunisie': LEGACY_IMAGES.metrologyComparator,
  'controle-qualite-pharmaceutique-agroalimentaire-titrage-karl-fischer': LEGACY_IMAGES.pharmaMortar,
  'spectrometrie-masse-lc-ms-ms-electrophorese-capillaire-sciex': LEGACY_IMAGES.researchChemist,
  'concevoir-equiper-laboratoire-cles-en-main-analyse-thermique-tunisie': LEGACY_IMAGES.turnkeyLab,
};

function formatDateFr(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('fr-TN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

function ArticleReader({
  article,
  onNavigate,
}: {
  article: BlogArticle;
  onNavigate: (path: string, hash?: string) => void;
}) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const wordCount = useMemo(() => countArticleWords(article), [article]);
  const relatedArticles = useMemo(
    () => BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 2),
    [article.slug],
  );
  const coverImage = ARTICLE_IMAGES[article.slug] ?? LEGACY_IMAGES.turnkeyLab;

  return (
    <div className="bg-white">
      {/* Bright Luminous Article Header */}
      <header className="bg-slate-50 border-b border-slate-200 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <nav
              aria-label="Fil d’Ariane"
              className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-5"
            >
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="hover:text-blue-600 transition-colors"
              >
                Accueil
              </button>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="hover:text-blue-600 transition-colors"
              >
                Blog &amp; Guides
              </button>
              <span aria-hidden="true">/</span>
              <span className="text-blue-600 font-semibold">{article.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
              <span className="font-semibold text-blue-600">
                {article.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{formatDateFr(article.publishedAt)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{wordCount} mots</span>
              <span aria-hidden="true">·</span>
              <span>{article.readTimeMinutes} min de lecture</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
              {article.title}
            </h1>

            <p className="mt-4 text-base text-slate-600 leading-relaxed">
              {article.excerpt}
            </p>

            <div className="mt-5 text-xs text-slate-500">
              Rédigé par <span className="font-semibold text-slate-800">{article.author}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm aspect-[16/10]">
              <img
                src={coverImage}
                alt={article.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content + Sticky Table of Contents */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sidebar Sommaire */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 mb-5"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retour aux 5 articles</span>
              </button>

              <h2 className="text-xs font-semibold text-slate-500 mb-3">
                Sommaire de l’article
              </h2>
              <nav aria-label="Sommaire de l’article" className="space-y-2.5">
                {article.sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-sm text-slate-700 hover:text-blue-600 transition-colors leading-snug"
                  >
                    <span className="font-mono text-xs text-slate-400 mr-1.5">
                      0{index + 1}.
                    </span>
                    {section.heading}
                  </a>
                ))}
                <a
                  href="#faq-article"
                  className="block text-sm text-slate-700 hover:text-blue-600 transition-colors leading-snug"
                >
                  <span className="font-mono text-xs text-slate-400 mr-1.5">
                    0{article.sections.length + 1}.
                  </span>
                  Questions fréquentes (FAQ)
                </a>
              </nav>
            </div>

            <div className="bg-blue-600 text-white rounded-xl p-6">
              <h3 className="text-base font-bold">
                Un projet d’équipement en Tunisie ?
              </h3>
              <p className="mt-2 text-xs text-blue-100 leading-relaxed">
                Échangez directement avec nos ingénieurs d’application basés à El Menzah 5, Tunis.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="mt-4 w-full px-4 py-2.5 text-xs font-semibold text-blue-700 bg-white hover:bg-blue-50 rounded-lg transition-colors"
              >
                Contacter TechnoLab
              </button>
            </div>
          </aside>

          {/* Article Body */}
          <article className="lg:col-span-8 max-w-[72ch]">
            <div className="space-y-5 text-base text-slate-700 leading-[1.75]">
              {article.introduction.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <div className="mt-12 space-y-12">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
                    {section.heading}
                  </h2>

                  <div className="space-y-4 text-base text-slate-700 leading-[1.75]">
                    {section.paragraphs.map((para) => (
                      <p key={para}>{para}</p>
                    ))}
                  </div>

                  {section.subsections && (
                    <div className="mt-6 space-y-6 pl-4 border-l border-slate-200">
                      {section.subsections.map((sub) => (
                        <div key={sub.subheading}>
                          <h3 className="text-lg font-bold text-slate-900 mb-2">
                            {sub.subheading}
                          </h3>
                          <div className="space-y-3 text-base text-slate-700 leading-[1.75]">
                            {sub.paragraphs.map((p) => (
                              <p key={p}>{p}</p>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-5 space-y-2.5 bg-slate-50 border border-slate-200 rounded-xl p-5">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="text-sm text-slate-700 leading-relaxed flex items-start gap-2.5"
                        >
                          <span
                            className="text-blue-600 font-bold select-none"
                            aria-hidden="true"
                          >
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Conclusion */}
            <section className="mt-12 pt-8 border-t border-slate-200">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">
                Conclusion et perspectives
              </h2>
              <div className="space-y-4 text-base text-slate-700 leading-[1.75]">
                {article.conclusion.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </section>

            {/* FAQ Section */}
            <section
              id="faq-article"
              className="mt-12 pt-8 border-t border-slate-200 scroll-mt-24"
            >
              <h2 className="text-2xl font-bold text-slate-900 mb-6">
                Questions fréquentes
              </h2>
              <div className="divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {article.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="bg-white">
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors"
                      >
                        <span className="text-sm font-semibold text-slate-900">
                          {faq.question}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Related Articles */}
            <section className="mt-14 pt-8 border-t border-slate-200">
              <h2 className="text-lg font-bold text-slate-900 mb-5">
                Poursuivre votre lecture
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {relatedArticles.map((rel) => (
                  <button
                    key={rel.slug}
                    type="button"
                    onClick={() => onNavigate(`/blog/${rel.slug}`)}
                    className="text-left bg-slate-50 border border-slate-200 hover:border-blue-300 rounded-xl p-5 transition-colors"
                  >
                    <span className="text-xs font-semibold text-blue-600">
                      {rel.category}
                    </span>
                    <h3 className="mt-1.5 text-sm font-bold text-slate-900 leading-snug">
                      {rel.title}
                    </h3>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-blue-600">
                      Lire l’article
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}

export function BlogPage({selectedSlug, onNavigate}: BlogPageProps) {
  const [activeCategory, setActiveCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedArticle = useMemo(
    () => BLOG_ARTICLES.find((a) => a.slug === selectedSlug),
    [selectedSlug],
  );

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_ARTICLES.filter((article) => {
      const matchesCategory =
        activeCategory === 'Tous' || article.category === activeCategory;
      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.keywords.some((kw) => kw.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  if (selectedArticle) {
    return <ArticleReader article={selectedArticle} onNavigate={onNavigate} />;
  }

  return (
    <div>
      {/* Warm Cobalt Header */}
      <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-slate-900 text-white py-16 lg:py-20 border-b border-blue-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold text-amber-300 mb-3">
              TechnoLab — Actualités &amp; Dossiers
            </p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
              Guides pratiques, normes ISO et retours d’expérience.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-blue-100 leading-relaxed">
              Cinq dossiers approfondis rédigés par nos spécialistes pour accompagner au quotidien les biologistes, métrologues, responsables qualité et chercheurs en Tunisie.
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search Toolbar */}
      <section className="bg-slate-50 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            className="flex flex-wrap items-center gap-1.5 bg-white border border-slate-200 p-1 rounded-lg"
            role="tablist"
            aria-label="Filtrer les articles par domaine"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher (ISO 17025, Karl Fischer...)"
              aria-label="Rechercher un article du blog"
              className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Articles List with Authentic Lab Photos */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-14 border border-slate-200 rounded-xl bg-slate-50">
              <p className="text-base font-semibold text-slate-900">
                Aucun article ne correspond à votre recherche.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Tous');
                  setSearchQuery('');
                }}
                className="mt-4 px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg"
              >
                Afficher tous les articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArticles.map((article, index) => {
                const words = countArticleWords(article);
                const isLead = index === 0 && activeCategory === 'Tous' && !searchQuery;
                const coverImage = ARTICLE_IMAGES[article.slug] ?? LEGACY_IMAGES.turnkeyLab;

                if (isLead) {
                  return (
                    <article
                      key={article.slug}
                      className="group md:col-span-2 grid grid-cols-1 lg:grid-cols-12 border border-slate-200 hover:border-blue-300 rounded-xl overflow-hidden bg-slate-50 transition-colors"
                    >
                      <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-slate-200 overflow-hidden">
                        <img
                          src={coverImage}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                            <span className="font-semibold text-blue-600">
                              {article.category}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatDateFr(article.publishedAt)}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{words} mots</span>
                            <span aria-hidden="true">·</span>
                            <span>{article.readTimeMinutes} min</span>
                          </div>
                          <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
                            {article.title}
                          </h2>
                          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                            {article.excerpt}
                          </p>
                          <p className="mt-4 text-xs text-slate-500">
                            Sujets couverts : {article.keywords.join(' · ')}
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                          <span className="text-xs text-slate-500">{article.author}</span>
                          <button
                            type="button"
                            onClick={() => onNavigate(`/blog/${article.slug}`)}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
                          >
                            <span>Lire l’article</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <article
                    key={article.slug}
                    className="group border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between bg-white hover:border-blue-300 transition-colors"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-slate-100 overflow-hidden border-b border-slate-100">
                        <img
                          src={coverImage}
                          alt={article.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="p-7">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-blue-600">
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{formatDateFr(article.publishedAt)}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{words} mots</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTimeMinutes} min</span>
                        </div>

                        <h2 className="mt-3 text-xl font-bold text-slate-900 leading-snug">
                          {article.title}
                        </h2>

                        <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                          {article.excerpt}
                        </p>

                        <p className="mt-4 text-xs text-slate-500">
                          Sujets couverts : {article.keywords.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="px-7 pb-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">{article.author}</span>
                      <button
                        type="button"
                        onClick={() => onNavigate(`/blog/${article.slug}`)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap"
                      >
                        <span>Lire l’article</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
