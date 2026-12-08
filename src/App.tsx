import {ArrowUp} from 'lucide-react';
import {useCallback, useEffect, useState} from 'react';
import {Footer} from './components/Footer';
import {Navbar} from './components/Navbar';
import {BLOG_ARTICLES} from './data/blogArticles';
import {BlogPage} from './pages/BlogPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {PartnersPage} from './pages/PartnersPage';
import {ServicesPage} from './pages/ServicesPage';
import {updatePageSeo} from './utils/seo';

function normalizePath(rawPath: string): string {
  const clean = rawPath.replace(/\/+$/, '');
  return clean === '' ? '/' : clean;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname),
  );
  const [showScrollTop, setShowScrollTop] = useState(false);

  const navigate = useCallback((path: string, hash?: string) => {
    const normalized = normalizePath(path);
    const fullTarget = hash ? `${normalized}${hash}` : normalized;

    if (normalizePath(window.location.pathname) !== normalized || hash) {
      window.history.pushState({}, '', fullTarget);
    }

    setCurrentPath(normalized);

    if (hash) {
      setTimeout(() => {
        const targetId = hash.replace(/^#/, '');
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      }, 60);
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);
    };
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic SEO updates per route
  useEffect(() => {
    if (currentPath === '/partenaires') {
      updatePageSeo({
        title: 'Partenaires | TechnoLab Tunisie – Beckman Coulter, METTLER TOLEDO, SCIEX',
        description:
          'Découvrez nos partenaires mondiaux en Tunisie : Beckman Coulter, METTLER TOLEDO, SCIEX et Immunotech CZ pour vos laboratoires cliniques et industriels.',
        path: '/partenaires',
      });
      return;
    }

    if (currentPath === '/services') {
      updatePageSeo({
        title: 'Services & Training Center | TechnoLab Tunisie',
        description:
          'Support technique certifié, maintenance, solutions de laboratoires clés en main et Training Center en Tunisie depuis plus de 25 ans.',
        path: '/services',
      });
      return;
    }

    if (currentPath === '/contact') {
      updatePageSeo({
        title: 'Contact & Devis | TechnoLab Tunisie – El Menzah 5, Tunis',
        description:
          'Contactez TechnoLab à El Menzah 5, Tunis (+216 71 766 745) pour un devis, une qualification ou un accompagnement de laboratoire.',
        path: '/contact',
      });
      return;
    }

    if (currentPath === '/blog') {
      updatePageSeo({
        title: 'Blog & Guides SEO Laboratoire | TechnoLab Tunisie',
        description:
          'Articles techniques et guides SEO sur l’automatisation clinique ISO 15189, la métrologie ISO 17025, le titrage Karl Fischer, la LC-MS/MS et le laboratoire clé en main.',
        path: '/blog',
      });
      return;
    }

    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      const article = BLOG_ARTICLES.find((a) => a.slug === slug);
      if (article) {
        updatePageSeo({
          title: article.seoTitle,
          description: article.metaDescription,
          path: `/blog/${article.slug}`,
          type: 'article',
          keywords: article.keywords,
          structuredData: [
            {
              '@context': 'https://schema.org',
              '@type': 'Article',
              headline: article.title,
              description: article.metaDescription,
              datePublished: article.publishedAt,
              author: {
                '@type': 'Organization',
                name: 'TechnoLab Tunisie',
              },
              publisher: {
                '@type': 'Organization',
                name: 'TechnoLab Tunisie',
                logo: {
                  '@type': 'ImageObject',
                  url: `${window.location.origin}/assets/aistudio/image_db69c6e8.png`,
                },
              },
            },
            {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: article.faqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          ],
        });
        return;
      }
    }

    // Default Home SEO
    updatePageSeo({
      title: 'TechnoLab Tunisie – Équipements et Solutions pour Laboratoires',
      description:
        'TechnoLab équipe les laboratoires de biologie clinique, pharma et métrologie en Tunisie depuis 25 ans. Distributeur officiel Beckman Coulter et METTLER TOLEDO.',
      path: '/',
    });
  }, [currentPath]);

  const renderPage = () => {
    if (currentPath === '/partenaires') {
      return <PartnersPage onNavigate={navigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesPage onNavigate={navigate} />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/blog') {
      return <BlogPage onNavigate={navigate} />;
    }
    if (currentPath.startsWith('/blog/')) {
      const slug = currentPath.replace('/blog/', '');
      return <BlogPage selectedSlug={slug} onNavigate={navigate} />;
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          aria-label="Revenir en haut de la page"
          className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-md bg-blue-600 hover:bg-blue-700 text-white shadow-md flex items-center justify-center transition-colors"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
