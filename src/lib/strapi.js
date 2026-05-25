const STRAPI = process.env.NEXT_PUBLIC_STRAPI_URL

async function strapiFetch(url) {
  if (!STRAPI) return null
  try {
    const res = await fetch(url, { next: { revalidate: 60 } })
    const json = await res.json()
    return json.data ?? null
  } catch {
    return null
  }
}

export async function getHomepage() {
  const data = await strapiFetch(
    `${STRAPI}/api/homepages?populate[hero_article][populate]=*&populate[featured_articles][populate]=*&populate[featured_products][populate]=*`
  )
  return Array.isArray(data) ? data[0] || null : data
}

export async function getArticles() {
  const data = await strapiFetch(
    `${STRAPI}/api/articles?populate[0]=cover_image&populate[1]=category&populate[2]=affiliate_products&sort=publishedAt:desc`
  )
  return data || []
}

export async function getArticleBySlug(slug) {
  const data = await strapiFetch(
    `${STRAPI}/api/articles?filters[slug][$eq]=${slug}&populate=*`
  )
  return data?.[0] || null
}

export async function getCategories() {
  const data = await strapiFetch(`${STRAPI}/api/categories`)
  return data || []
}

export async function getFeaturedProducts() {
  const data = await strapiFetch(
    `${STRAPI}/api/products?filters[featured][$eq]=true&populate[0]=image&populate[1]=category`
  )
  return data || []
}

export function getStrapiMedia(imageObj) {
  const url = imageObj?.url ?? null
  if (!url) return null
  if (url.startsWith('http')) return url
  return `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`
}
