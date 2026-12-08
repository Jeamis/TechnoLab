import {ChevronDown, Menu, X} from 'lucide-react';
import {useEffect, useRef, useState} from 'react';
import {SOLUTION_DOMAINS} from '../data/siteData';

export type RoutePath =
  | '/'
  | '/partenaires'
  | '/services'
  | '/blog'
  | '/contact'
  | `/blog/${string}`;

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string, hash?: string) => void;
}

export function Navbar({currentPath, onNavigate}: NavbarProps) {
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setProductsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavClick = (path: string, hash?: string) => {
    setProductsOpen(false);
    setMobileMenuOpen(false);
    onNavigate(path, hash);
  };

  const navLinkClass = (active: boolean) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 py-1 border-b-2 ${
      active
        ? 'text-blue-600 border-blue-600'
        : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark/Logo (Single element) */}
        <button
          type="button"
          onClick={() => handleNavClick('/')}
          className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
          aria-label="TechnoLab Tunisie — Accueil"
        >
          <img
            src="/assets/aistudio/image_db69c6e8.png"
            alt="TechnoLab Technologie et Laboratoire"
            className="h-9 w-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          className="hidden lg:flex items-center gap-7"
          aria-label="Navigation principale"
        >
          <button
            type="button"
            onClick={() => handleNavClick('/partenaires')}
            className={navLinkClass(currentPath === '/partenaires')}
          >
            Partenaires
          </button>

          {/* Nos Produits: strictement un bouton sans lien externe */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              className={`whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-150 py-1 inline-flex items-center gap-1.5 border-b-2 ${
                productsOpen
                  ? 'text-blue-600 border-blue-600'
                  : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
              }`}
            >
              <span>Nos Produits</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  productsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {productsOpen && (
              <div className="absolute left-0 top-full mt-3 w-[380px] bg-white border border-slate-200 shadow-lg rounded-lg p-4 z-50">
                <div className="pb-2.5 mb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Gammes &amp; Pôles Technologiques
                  </span>
                  <span className="text-xs font-mono text-blue-600">
                    4 pôles
                  </span>
                </div>
                <div className="space-y-1">
                  {SOLUTION_DOMAINS.map((domain) => (
                    <button
                      key={domain.id}
                      type="button"
                      onClick={() => handleNavClick('/', `#${domain.id}`)}
                      className="w-full text-left px-3 py-2.5 rounded-md hover:bg-slate-50 transition-colors group"
                    >
                      <div className="text-sm font-semibold text-slate-900 group-hover:text-blue-600">
                        {domain.index}. {domain.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {domain.partnerBrand}
                      </div>
                    </button>
                  ))}
                </div>
                <div className="pt-3 mt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-500">
                    Fiches techniques disponibles sur demande
                  </span>
                  <button
                    type="button"
                    onClick={() => handleNavClick('/contact')}
                    className="text-xs font-semibold text-blue-600 hover:text-blue-700 whitespace-nowrap shrink-0"
                  >
                    Nous contacter
                  </button>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('/services')}
            className={navLinkClass(currentPath === '/services')}
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('/blog')}
            className={navLinkClass(currentPath.startsWith('/blog'))}
          >
            Blog
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className={navLinkClass(currentPath === '/contact')}
          >
            Contact
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Demander un devis
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-slate-200 text-slate-700 hover:bg-slate-50"
            aria-label={mobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleNavClick('/partenaires')}
            className="w-full text-left px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-md min-h-[44px]"
          >
            Partenaires
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('/', '#solutions')}
            className="w-full text-left px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-md min-h-[44px]"
          >
            Nos Produits
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('/services')}
            className="w-full text-left px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-md min-h-[44px]"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('/blog')}
            className="w-full text-left px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-md min-h-[44px]"
          >
            Blog
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('/contact')}
            className="w-full text-left px-3 py-3 text-base font-medium text-slate-800 hover:bg-slate-50 rounded-md min-h-[44px]"
          >
            Contact
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => handleNavClick('/contact')}
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md min-h-[44px]"
            >
              Demander un devis
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
