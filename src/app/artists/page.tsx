import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { artists, categories } from '@/lib/data'

export const metadata: Metadata = {
  title: 'Artists',
  description: 'Meet the local artists behind Ruby\'s Gift — Over 100 talented creators from Charlotte, NC sharing their handcrafted art.',
}

export default function ArtistsPage() {
  return (
    <>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <span className="label mb-4 block">Our Community</span>
          <h1 className="display-lg mb-4">Meet Our Artists</h1>
          <p className="body-md text-slate-warm max-w-lg mx-auto">
            Over 100 talented local creators bring their unique vision and craft to Ruby's Gift. Discover the stories behind the art.
          </p>
        </div>
      </header>

      {/* Filter Section */}
      <section className="section pt-12">
        <div className="container">
          <div className="filter-bar">
            <span className="text-sm text-muted tracking-wide">Filter by medium:</span>
            <div className="flex flex-wrap gap-2">
              <button className="filter-btn active">All Artists</button>
              <button className="filter-btn">Paintings</button>
              <button className="filter-btn">Pottery</button>
              <button className="filter-btn">Jewelry</button>
              <button className="filter-btn">Houseware</button>
              <button className="filter-btn">Cards & Prints</button>
            </div>
          </div>

          {/* Artists Grid */}
          <div className="artist-grid mt-8">
            {artists.map((artist) => (
              <Link
                key={artist.id}
                href={`/artists/${artist.handle}`}
                className="card p-6 group"
              >
                <div className="flex items-center gap-4 mb-6">
                  {/* Avatar */}
                  <div className="w-20 h-20 rounded-full bg-cream-dark border-2 border-border overflow-hidden flex-shrink-0">
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="font-display text-2xl text-burnished">
                        {artist.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  {/* Info */}
                  <div>
                    <h3 className="heading-md mb-1">{artist.name}</h3>
                    <p className="body-sm text-muted">{artist.categories.join(' • ')}</p>
                  </div>
                </div>

                {/* Categories */}
                <div className="flex flex-wrap gap-2">
                  {artist.categories.map((cat) => (
                    <span
                      key={cat}
                      className="text-xs tracking-wider uppercase px-3 py-1 bg-cream text-slate-warm"
                    >
                      {cat}
                    </span>
                  ))}
                </div>

                {/* Product count */}
                <p className="text-sm text-muted mt-4">
                  {artist.productCount} products
                </p>
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="body-lg text-slate-warm mb-6">
              Are you a local artist? Join our community!
            </p>
            <Link href="/submit" className="btn btn-primary">
              Submit Your Art
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}