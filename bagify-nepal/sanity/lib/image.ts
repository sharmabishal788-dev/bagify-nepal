import { createImageUrlBuilder, type SanityImageSource } from '@sanity/image-url'

import { dataset, projectId } from '../env'

// https://www.sanity.io/docs/image-url
const builder = createImageUrlBuilder({ projectId, dataset })

export const urlFor = (source: SanityImageSource) => {
  return builder.image(source)
}

/**
 * Accepts either a Sanity image object or a plain string path (used by the
 * static fallback dataset in data/products.js) and always returns a usable
 * <Image> src.
 */
export function resolveImage(
  image: SanityImageSource | string | null | undefined,
  width = 800,
  height = 1000
) {
  if (!image) return '/images/placeholder.png'
  if (typeof image === 'string') return image
  return urlFor(image).width(width).height(height).fit('crop').auto('format').url()
}
