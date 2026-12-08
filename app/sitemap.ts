import type { MetadataRoute } from 'next'
import { albums } from '@/lib/gallery'
import { newsDetails } from '@/lib/news'
import {
  activitiesReady,
  activityLinks,
  admissionLinks,
  campusLinks,
  facilitiesReady,
  facilityLinks,
  moreLinks,
  parentLinks,
  site,
} from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...(facilitiesReady ? ['/facilities', ...facilityLinks.map((link) => link.href)] : []),
    '/gallery',
    '/news-events',
    ...[...campusLinks, ...admissionLinks, ...(activitiesReady ? activityLinks : []), ...parentLinks, ...moreLinks].map(
      (link) => link.href,
    ),
    ...albums.map((album) => `/gallery/${album.slug}`),
    ...newsDetails.map((item) => item.href),
  ]
  return [{ url: site.url, priority: 1 }, ...paths.map((path) => ({ url: `${site.url}${path}`, priority: 0.7 }))]
}
