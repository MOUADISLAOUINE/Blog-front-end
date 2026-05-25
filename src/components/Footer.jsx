import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 mt-20">
      <div className="max-w-6xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">

        <div className="col-span-2 md:col-span-1">
          <p className="font-serif text-2xl text-stone-100 mb-3">MAISON.</p>
          <p className="text-sm leading-relaxed">
            Un coin cosy d'internet pour les amoureux de la déco et du design intérieur.
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-stone-200 mb-4">Explorer</p>
          <ul className="space-y-2 text-sm">
            {['Living Room', 'Bedroom', 'Kitchen', 'Outdoor', 'DIY'].map(c => (
              <li key={c}>
                <Link href={`/category/${c.toLowerCase().replace(' ', '-')}`}
                  className="hover:text-amber-500 transition-colors">{c}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-stone-200 mb-4">Ressources</p>
          <ul className="space-y-2 text-sm">
            {['Guides DIY', 'Tendances', 'Budget déco', 'Shop picks'].map(r => (
              <li key={r}><a href="#" className="hover:text-amber-500 transition-colors">{r}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs uppercase tracking-widest text-stone-200 mb-4">À propos</p>
          <ul className="space-y-2 text-sm">
            {['About', 'Contact', 'Politique de confidentialité', 'Disclosure'].map(a => (
              <li key={a}><a href="#" className="hover:text-amber-500 transition-colors">{a}</a></li>
            ))}
          </ul>
        </div>

      </div>

      <div className="border-t border-stone-800 py-5">
        <p className="text-center text-xs text-stone-600 leading-relaxed">
          * Ce blog contient des liens affiliés. Nous pouvons toucher une commission
          sans frais supplémentaires pour vous. · &copy; 2025 MAISON. Tous droits réservés.
        </p>
      </div>

    </footer>
  )
}
