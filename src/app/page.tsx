import Link from 'next/link'
import { ArrowRight, ChevronDown } from 'lucide-react'

// Hero Section
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-linen to-cream-dark" />
      <div 
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0L100 50L50 100L0 50z' fill='none' stroke='%23C4956A' stroke-width='0.5' opacity='0.1'/%3E%3C/svg%3E")`,
          backgroundSize: '100px 100px',
        }}
      />

      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 lg:py-24">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <span className="inline-block mb-6 px-4 py-2 bg-amber/10 border border-border text-xs tracking-widest uppercase text-muted">
              Charlotte, NC • Est. 2019
            </span>
            <h1 className="display-hero mb-8">
              Where <em className="font-accent italic text-amber">Local Art</em>
              <br />
              Meets Heart
            </h1>
            <p className="body-lg text-slate-warm mb-10 max-w-lg mx-auto lg:mx-0">
              A curated collection from over 100 local artists, each piece telling a story of creativity, craftsmanship, and community.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link href="/category/all" className="btn btn-primary">
                Explore Collections
              </Link>
              <Link href="/submit" className="btn btn-outline">
                Become an Artist
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm lg:max-w-md">
              <div className="aspect-[4/5] bg-cream-dark border border-border-strong shadow-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-6 rounded-full border-2 border-amber/30 flex items-center justify-center">
                    <span className="font-display text-4xl text-amber">R</span>
                  </div>
                  <p className="font-display text-2xl text-burnished">Local Art</p>
                  <p className="text-sm text-muted mt-2 tracking-wider uppercase">Est. 2019</p>
                </div>
              </div>
              {/* Decorative element */}
              <div className="absolute -top-5 -right-5 w-20 h-20 border border-amber opacity-30">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 border border-amber" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs tracking-widest uppercase text-muted">Scroll to discover</span>
        <div className="w-px h-10 bg-gradient-to-b from-amber to-transparent animate-gentle-pulse" />
      </div>
    </section>
  )
}

// Categories Section
const categories = [
  {
    name: 'Houseware',
    description: 'Candles, soaps, bath products & home essentials',
    href: '/category/houseware',
    icon: '🕯️',
  },
  {
    name: 'Art & Paintings',
    description: 'Watercolors, abstracts, landscapes, prints & wall art',
    href: '/category/art-paintings',
    icon: '🎨',
  },
  {
    name: 'Jewelry',
    description: 'Beaded, crystal, costume & handcrafted pieces',
    href: '/category/jewelry',
    icon: '💎',
  },
  {
    name: 'Pottery & Ceramics',
    description: 'Mugs, bowls, platters, sculptures & Raku pottery',
    href: '/category/pottery-ceramics',
    icon: '🏺',
  },
  {
    name: 'Knick Knacks & Gifts',
    description: 'Cards, ornaments, dolls, prints & small treasures',
    href: '/category/knick-knacks',
    icon: '🎁',
  },
]

function Categories() {
  return (
    <section className="section" id="categories">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label mb-4 block">Our Collections</span>
          <h2 className="display-lg mb-6">
            Find Something
            <br />
            <em className="font-accent italic text-amber">Wonderful</em>
          </h2>
          <p className="body-md text-slate-warm">
            Browse our curated collections of handcrafted treasures from local artisans.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              href={category.href}
              className="card group"
            >
              <div className="aspect-[4/5] bg-linen flex items-center justify-center overflow-hidden">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-slow">
                  {category.icon}
                </span>
              </div>
              <div className="card-body">
                <h3 className="heading-md mb-2">{category.name}</h3>
                <p className="body-sm text-slate-warm mb-4">{category.description}</p>
                <span className="inline-flex items-center gap-2 text-sm text-amber group-hover:gap-3 transition-all">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

// Featured Artists Section
const featuredArtists = [
  { name: 'Herb Dickenson', medium: 'Paintings & Landscapes' },
  { name: 'David Matthews', medium: 'Pottery & Ceramics' },
  { name: 'Scott Partridge', medium: 'Art Prints & Cards' },
  { name: 'Vivian Coleman', medium: 'Notecards & Mugs' },
]

function FeaturedArtists() {
  return (
    <section className="section bg-linen/50">
      <div className="container">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="label mb-4 block">Meet Our Artists</span>
          <h2 className="display-lg mb-6">
            The <em className="font-accent italic text-amber">Creative</em> Souls
          </h2>
          <p className="body-md text-slate-warm">
            Every piece has a story. Meet the talented local artists behind our collection.
          </p>
        </div>

        {/* Artists Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredArtists.map((artist) => (
            <Link key={artist.name} href={`/artists/${artist.name.toLowerCase().replace(' ', '-')}`} className="text-center group">
              <div className="aspect-square bg-cream-dark border border-border mb-6 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-slow">
                  <div className="w-20 h-20 rounded-full bg-amber/20 flex items-center justify-center">
                    <span className="font-display text-2xl text-burnished">
                      {artist.name.charAt(0)}
                    </span>
                  </div>
                </div>
              </div>
              <h3 className="heading-md mb-1">{artist.name}</h3>
              <p className="body-sm text-muted">{artist.medium}</p>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link href="/artists" className="btn btn-ghost">
            View All Artists
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

// Story Section
function Story() {
  return (
    <section className="section relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-linen to-cream" />
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div>
            <span className="label mb-4 block">Our Story</span>
            <h2 className="display-lg mb-8">
              Named After
              <br />
              <em className="font-accent italic text-amber">Aunt Ruby</em>
            </h2>
            <div className="body-md text-slate-warm space-y-6">
              <p>
                Ruby's Gift was born from a simple belief: that local art has the power to transform spaces and connect communities. Named after Patricia's beloved Aunt Ruby, who taught her the warmth of Southern hospitality and the joy of opening one's heart to others.
              </p>
              <p>
                Located between Charlotte's Elizabeth and Plaza Midwood neighborhoods, we've grown from a small dream into a thriving community of over 100 local artists, each bringing their unique vision and craft to our eclectic collection.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="my-8 p-6 bg-white border-l-2 border-amber">
              <p className="font-accent italic text-lg text-primary mb-2">
                "Every piece in our shop carries a piece of someone's heart. That's the gift we share with you."
              </p>
              <cite className="text-sm text-muted not-italic tracking-wide">
                — Patricia, Founder
              </cite>
            </blockquote>

            <Link href="/about" className="btn btn-outline">
              Read Our Full Story
            </Link>
          </div>

          {/* Visual */}
          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-full max-w-sm">
              <div className="aspect-[4/5] bg-cream-dark border border-border-strong shadow-xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 mx-auto mb-6 rounded-full border border-amber/30 flex items-center justify-center">
                    <span className="font-display text-5xl text-burnished">R</span>
                  </div>
                  <p className="font-display text-2xl italic text-burnished">Est. 2019</p>
                  <p className="text-sm text-muted mt-2 tracking-wider uppercase">Charlotte, NC</p>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 w-24 h-24 border border-amber opacity-20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// CTA Section
function CTA() {
  return (
    <section className="section">
      <div className="container">
        <div className="bg-espresso py-16 md:py-24 px-8 md:px-16 text-center relative overflow-hidden">
          {/* Pattern overlay */}
          <div 
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C4956A' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
          
          <div className="relative z-10">
            <h2 className="display-md text-cream mb-6">Are You a Local Artist?</h2>
            <p className="body-lg text-cream/80 max-w-lg mx-auto mb-8">
              We're always looking for talented creators to join our community. Submit your work and become part of Ruby's Gift family.
            </p>
            <Link href="/submit" className="btn btn-primary bg-amber border-amber hover:bg-amber-light hover:border-amber-light">
              Submit Your Art
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

// Newsletter Section
function Newsletter() {
  return (
    <section className="section bg-linen">
      <div className="container container-narrow text-center">
        <span className="label mb-4 block">Stay Connected</span>
        <h2 className="heading-lg mb-4">Join Our Community</h2>
        <p className="body-md text-slate-warm mb-8">
          Be the first to know about new artists, special events, and exclusive offers.
        </p>
        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="input flex-1"
            required
          />
          <button type="submit" className="btn btn-primary whitespace-nowrap">
            Subscribe
          </button>
        </form>
        <p className="body-sm text-muted mt-4">
          We respect your privacy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  )
}

// Diamond Divider
function DiamondDivider() {
  return (
    <div className="container py-4">
      <div className="divider-diamonds">
        <div className="diamonds">
          <span className="diamond" />
          <span className="diamond" />
          <span className="diamond" />
        </div>
      </div>
    </div>
  )
}

// Homepage
export default function HomePage() {
  return (
    <>
      <Hero />
      <DiamondDivider />
      <Categories />
      <FeaturedArtists />
      <Story />
      <CTA />
      <Newsletter />
    </>
  )
}