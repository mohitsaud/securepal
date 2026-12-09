import type { Metadata } from 'next';
import type { ReactNode } from 'react';

export const SITE_URL = 'https://www.securepal.com.au';

const socialImage = '/opengraph-image';

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  indexable?: boolean;
  type?: 'website' | 'article';
  image?: string;
  publishedTime?: string;
  authors?: string[];
}

export function createPageMetadata({
  title,
  description,
  path,
  indexable = true,
  type = 'website',
  image = socialImage,
  publishedTime,
  authors,
}: PageMetadataOptions): Metadata {
  const url = new URL(path, SITE_URL).toString();
  const brandedTitle = `${title} | SecurePal`;
  const isDefaultSocialImage = image === socialImage;

  const openGraphImage = isDefaultSocialImage
    ? { url: image, width: 1200, height: 630, alt: title }
    : { url: image, alt: title };

  return {
    title: { absolute: brandedTitle },
    description,
    alternates: { canonical: url },
    robots: { index: indexable, follow: true },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: 'SecurePal',
      locale: 'en_AU',
      type,
      ...(type === 'article' && publishedTime ? { publishedTime } : {}),
      ...(type === 'article' && authors?.length ? { authors } : {}),
      images: [openGraphImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: brandedTitle,
      description,
      images: [image],
    },
  };
}

export function MetadataLayout({ children }: { children: ReactNode }) {
  return children;
}
