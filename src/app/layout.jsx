import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

export const metadata = {
  title: {
    template: '%s | MAISON',
    default: 'MAISON — Home Decor & Design',
  },
  description: 'Inspiration déco, guides DIY et sélections affiliate pour votre intérieur.',
  metadataBase: new URL('https://mon-blog-frontend.vercel.app'),
  robots: { index: true, follow: true },
  openGraph: {
    title: 'MAISON — Home Decor & Design',
    description: 'Inspiration déco, guides DIY et sélections affiliate pour votre intérieur.',
    type: 'website',
    siteName: 'MAISON',
    locale: 'fr_FR',
  },
  twitter: { card: 'summary_large_image' },
}

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="bg-[#F7F3EF] text-stone-900 antialiased">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  )
}
