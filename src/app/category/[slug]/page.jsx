import { getCategories, getArticles } from '@/lib/strapi'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ArticleCard from '@/components/ArticleCard'

export async function generateStaticParams() {
  try {
    const categories = await getCategories()
    return categories.map(c => ({ slug: c.slug }))
  } catch {
    return []
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const name = slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
  return {
    title: name,
    openGraph: {
      title: `${name} — MAISON`,
      description: `Articles de la catégorie ${name}.`,
    },
  }
}

export default async function CategoryPage({ params }) {
  const { slug } = await params
  const categories = await getCategories()
  const category = categories.find(c => c.slug === slug)
  if (!category) notFound()

  const articles = await getArticles()
  const filtered = articles.filter(a => a.category?.slug === slug)

  return (
    <main className="max-w-6xl mx-auto px-6 py-12">
      <Link href="/" className="text-xs text-stone-400 hover:text-stone-600 tracking-widest uppercase">
        &larr; All articles
      </Link>

      <h1 className="text-3xl font-serif mt-8 mb-2 text-stone-900 capitalize">
        {slug.replace(/-/g, ' ')}
      </h1>
      <p className="text-stone-400 mb-10 text-sm">
        {filtered.length} article{filtered.length !== 1 ? 's' : ''}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filtered.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="text-stone-400 text-sm">No articles in this category yet.</p>
      )}
    </main>
  )
}
