import Image from 'next/image'
import Link from 'next/link'
import { getStrapiMedia } from '@/lib/strapi'

export default function HeroPost({ article }) {
  if (!article) return null

  const imgUrl = getStrapiMedia(article.cover_image)

  return (
    <section className="grid md:grid-cols-5 min-h-[380px]">

      {/* Image */}
      <div className="md:col-span-3 relative bg-stone-200 min-h-[240px]">
        {imgUrl ? (
          <Image src={imgUrl} alt={article.title}
            fill className="object-cover" priority />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center
                          text-stone-400 text-sm">
            Image à venir
          </div>
        )}
      </div>

      {/* Texte */}
      <div className="md:col-span-2 bg-[#F7F3EF] border-l border-stone-200
                      flex flex-col justify-center gap-4 px-10 py-10">
        <span className="text-xs tracking-widest uppercase text-amber-700 font-semibold">
          {article.category?.name} · Trending
        </span>
        <h1 className="font-serif text-2xl leading-snug text-stone-900">
          {article.title}
        </h1>
        <p className="text-sm text-stone-500 leading-relaxed">
          {article.excerpt}
        </p>
        <p className="text-xs text-stone-400">{article.reading_time} min de lecture</p>
        <div className="flex gap-3 mt-2">
          <Link href={`/articles/${article.slug}`}
            className="bg-stone-900 text-white text-xs tracking-widest uppercase
                       px-5 py-3 hover:bg-stone-700 transition-colors">
            Lire l'article
          </Link>
          <Link href="/shop"
            className="border border-amber-700 text-amber-700 text-xs tracking-widest
                       uppercase px-5 py-3 hover:bg-amber-700 hover:text-white
                       transition-colors">
            Shop the look
          </Link>
        </div>
      </div>

    </section>
  )
}