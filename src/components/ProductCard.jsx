import Image from 'next/image'
import { getStrapiMedia } from '@/lib/strapi'

export default function ProductCard({ product }) {
  const imgUrl = getStrapiMedia(product.image)
  return (
    <div className="border border-stone-200 rounded-lg overflow-hidden bg-white
                    hover:shadow-md transition-shadow">

      <div className="relative h-36 bg-stone-100">
        {imgUrl ? (
          <Image src={imgUrl} alt={product.name} fill className="object-cover" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-stone-300 text-sm">
            Photo à venir
          </div>
        )}
      </div>

      <div className="p-3">
        <p className="text-sm font-medium text-stone-900 leading-snug">
          {product.name}
        </p>
        <p className="text-xs text-stone-400 mt-1">{product.retailer}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-base font-bold text-amber-700">
            ${product.price}
          </span>
          <a href={product.affiliate_url}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="text-xs bg-stone-900 text-white px-3 py-1.5
                       hover:bg-stone-700 transition-colors tracking-wide">
            Buy →
          </a>
        </div>
      </div>

    </div>
  )
}
