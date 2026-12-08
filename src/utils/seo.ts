export interface SeoConfig {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  keywords?: string[];
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

function setMetaTag(selector: string, attribute: string, value: string, content: string) {
  let element = document.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, value);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function updatePageSeo(config: SeoConfig) {
  document.title = config.title;

  setMetaTag('meta[name="description"]', 'name', 'description', config.description);
  if (config.keywords && config.keywords.length > 0) {
    setMetaTag('meta[name="keywords"]', 'name', 'keywords', config.keywords.join(', '));
  }

  const canonicalUrl = `${window.location.origin}${config.path}`;
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  setMetaTag('meta[property="og:title"]', 'property', 'og:title', config.title);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', config.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', config.type ?? 'website');
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', config.title);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', config.description);

  const existingScript = document.getElementById('dynamic-seo-jsonld');
  if (existingScript) {
    existingScript.remove();
  }

  if (config.structuredData) {
    const script = document.createElement('script');
    script.id = 'dynamic-seo-jsonld';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(config.structuredData);
    document.head.appendChild(script);
  }
}
