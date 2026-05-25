import { getArticleBySlug, getArticles, getStrapiMedia } from '@/lib/strapi'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import ProductCard from '@/components/ProductCard'

export async function generateStaticParams() {
  try {
    const articles = await getArticles()
    return articles.map(a => ({ slug: a.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) return {}
  return {
    title: article.seo_title || article.title,
    description: article.seo_description || article.excerpt,
    openGraph: {
      title: article.seo_title || article.title,
      description: article.seo_description || article.excerpt,
      images: article.cover_image ? [{ url: getStrapiMedia(article.cover_image) }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.seo_title || article.title,
      description: article.seo_description || article.excerpt,
      images: article.cover_image ? [getStrapiMedia(article.cover_image)] : [],
    },
  }
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = await getArticleBySlug(slug)
  if (!article) notFound()

  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/" className="text-xs text-stone-400 hover:text-stone-600 tracking-widest uppercase">
        &larr; Back to homepage
      </Link>

      <span className="block mt-8 text-amber-700 text-sm uppercase tracking-widest">
        {article.category?.name}
      </span>
      <h1 className="text-4xl font-serif mt-2 mb-4 text-stone-900">{article.title}</h1>
      <p className="text-stone-500 mb-8 text-sm">{article.reading_time} min de lecture</p>

      {article.cover_image && (
        <Image
          src={getStrapiMedia(article.cover_image)}
          alt={article.title}
          width={800} height={500}
          className="w-full object-cover mb-10"
        />
      )}

      <div className="text-stone-800 leading-relaxed space-y-4">
        {article.content?.split('\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {article.affiliate_products?.length > 0 && (
        <div className="mt-14 pt-10 border-t border-stone-200">
          <p className="text-xs text-stone-400 mb-6 italic">
            Cet article contient des liens affiliés. Nous pouvons toucher une commission
            sans frais supplémentaires pour vous.
          </p>
          <h3 className="text-xl font-serif mb-5 text-stone-900">Shop the look</h3>
          <div className="grid grid-cols-2 gap-4">
            {article.affiliate_products.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </main>
  )
}
