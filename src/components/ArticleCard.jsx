import Image from 'next/image'
import Link from 'next/link'
import { getStrapiMedia } from '@/lib/strapi'

export default function ArticleCard({ article }) {
  const imgUrl = getStrapiMedia(article.cover_image)
  const hasAffiliate = article.affiliate_products?.length > 0

  return (
    <Link href={`/articles/${article.slug}`}
      className="group border border-stone-200 rounded-lg overflow-hidden
                 bg-white hover:shadow-md transition-shadow block">

      <div className="relative h-48 bg-stone-100">
        {imgUrl ? (
          <Image src={imgUrl} alt={article.title}
            fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-stone-300">
            Pas d'image
          </div>
        )}
      </div>

      <div className="p-4">
        <span className="text-xs tracking-widest uppercase text-amber-700 font-semibold">
          {article.category?.name}
        </span>
        <h3 className="font-serif text-base leading-snug text-stone-900 mt-2">
          {article.title}
        </h3>
        <p className="text-xs text-stone-400 mt-1 line-clamp-2">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-stone-400">
            {article.reading_time} min de lecture
          </span>
          {hasAffiliate && (
            <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded">
              Affiliate picks
            </span>
          )}
        </div>
      </div>

    </Link>
  )
}
