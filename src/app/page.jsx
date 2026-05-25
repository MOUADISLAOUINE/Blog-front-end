import { getHomepage, getArticles, getFeaturedProducts } from '@/lib/strapi'
import HeroPost from '@/components/HeroPost'
import ArticleCard from '@/components/ArticleCard'
import ProductCard from '@/components/ProductCard'

export async function generateMetadata() {
  return {
    title: 'MAISON — Home Decor & Design',
    description: 'Inspiration déco, guides DIY et sélections affiliate pour votre intérieur.',
  }
}

export default async function HomePage() {
  const homepage = await getHomepage()
  const articles = await getArticles()
  const products = await getFeaturedProducts()

  return (
    <main>
      <HeroPost article={homepage?.hero_article} />

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-serif mb-6">Latest articles</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      <section className="bg-stone-100 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl font-serif mb-2">Shop the look</h2>
          <p className="text-sm text-stone-400 mb-6">
            Pieces we love — affiliate links support this blog ♡
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
