import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { absoluteUrl, DEFAULT_OG_IMAGE, SITE_NAME } from '../lib/site';

interface SEOProps {
  title: string;
  description: string;
  /** Path or absolute URL. Defaults to the current path, without query string. */
  canonical?: string;
  image?: string;
  type?: string;
  noindex?: boolean;
  schema?: Record<string, any> | Record<string, any>[];
}

// useLayoutEffect warns during the build-time prerender, where it never runs anyway.
const useClientLayoutEffect = typeof window === 'undefined' ? () => {} : useLayoutEffect;

export default function SEO({
  title,
  description,
  canonical,
  image = DEFAULT_OG_IMAGE,
  type = 'website',
  noindex = false,
  schema,
}: SEOProps) {
  const { pathname } = useLocation();
  const url = absoluteUrl(canonical || pathname);
  const imageUrl = absoluteUrl(image);

  // The prerendered HTML already carries head tags; drop them once React renders its own,
  // otherwise every page would have two titles and two canonicals.
  useClientLayoutEffect(() => {
    document.head.querySelectorAll('[data-prerendered]').forEach((el) => el.remove());
  }, []);

  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      {!noindex && <link rel="canonical" href={url} />}

      <meta property="og:type" content={type} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />

      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
      )}
    </>
  );
}
