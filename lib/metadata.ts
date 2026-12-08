import type { Metadata } from 'next'
import { site } from './site'

export function pageMeta(
  title: string,
  description: string,
  path: string,
  image = '/images/campus/campus.webp',
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.name,
      type: 'website',
      images: [image],
    },
  }
}
