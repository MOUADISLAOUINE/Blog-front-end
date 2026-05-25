import Link from 'next/link'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#F7F3EF] border-b border-stone-200">

      {/* Barre promo affiliate */}
      <div className="bg-stone-900 text-center py-2 text-xs tracking-widest text-stone-300">
        Summer 2025 &nbsp;·&nbsp;
        <a href="#" className="text-amber-500 hover:underline">
          Shop the collection →
        </a>
      </div>

      {/* Nav principale */}
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Liens gauche */}
        <ul className="hidden md:flex gap-6 text-xs tracking-widest uppercase text-stone-500">
          {['Rooms','Style','DIY','Trends'].map(item => (
            <li key={item}>
              <Link href={`/category/${item.toLowerCase()}`}
                className="hover:text-amber-700 transition-colors">
                {item}
              </Link>
            </li>
          ))}
        </ul>

        {/* Logo centre */}
        <Link href="/"
          className="font-serif text-2xl font-bold tracking-tight text-stone-900">
          MAISON.
        </Link>

        {/* Bouton droite */}
        <div className="flex items-center gap-4">
          <Link href="/shop"
            className="hidden md:block text-xs tracking-widest uppercase
                       border border-stone-900 px-4 py-2 hover:bg-stone-900
                       hover:text-white transition-colors">
            Shop picks
          </Link>
        </div>

      </nav>
    </header>
  )
}