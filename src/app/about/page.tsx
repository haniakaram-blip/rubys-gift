import { Metadata } from 'next'
import Link from 'next/link'
import { Heart, Users, Palette, MapPin } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Our Story',
  description: "Learn about Ruby's Gift — A Charlotte, NC local artist community gift shop featuring over 100 local artists with handmade goods.",
}

const features = [
  {
    icon: Heart,
    title: 'Handcrafted Quality',
    description: 'Every item in our shop is carefully handcrafted by local artisans, ensuring unique quality and character.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We support over 100 local artists, providing a platform for their creativity to reach the community.',
  },
  {
    icon: Palette,
    title: 'Unique Selection',
    description: 'From pottery to paintings, jewelry to candles — discover one-of-a-kind treasures you won\'t find anywhere else.',
  },
  {
    icon: MapPin,
    title: 'Local Roots',
    description: 'Located between Elizabeth and Plaza Midwood, we\'re proud to be part of Charlotte\'s vibrant arts scene.',
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <span className="label mb-4 block">Our Story</span>
          <h1 className="display-lg mb-4">Named After <em className="font-accent italic text-amber">Aunt Ruby</em></h1>
          <p className="body-md text-slate-warm max-w-lg mx-auto">
            A story of love, community, and the belief that local art has the power to transform spaces and connect hearts.
          </p>
        </div>
      </header>

      {/* Story Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <div className="order-2 lg:order-1">
              <div className="body-md text-slate-warm space-y-6">
                <p>
                  Ruby's Gift was born from a simple belief: that local art has the power to transform spaces and connect communities. Named after Patricia's beloved Aunt Ruby, who taught her the warmth of Southern hospitality and the joy of opening one's heart to others.
                </p>
                <p>
                  What started as a small dream has grown into a thriving community of over 100 local artists, each bringing their unique vision and craft to our eclectic collection. From handcrafted jewelry and pottery to stunning paintings and artisan candles, every piece tells a story.
                </p>
                <p>
                  Located between Charlotte's Elizabeth and Plaza Midwood neighborhoods, our shop has become a destination for those seeking meaningful gifts and unique home décor. But more than that, it's become a gathering place for artists and art lovers alike.
                </p>
              </div>

              {/* Quote */}
              <blockquote className="my-8 p-6 bg-linen border-l-2 border-amber">
                <p className="font-accent italic text-lg text-primary mb-2">
                  "Every piece in our shop carries a piece of someone's heart. That's the gift we share with you."
                </p>
                <cite className="text-sm text-muted not-italic tracking-wide">
                  — Patricia, Founder
                </cite>
              </blockquote>

              <Link href="/submit" className="btn btn-outline">
                Become an Artist
              </Link>
            </div>

            {/* Visual */}
            <div className="order-1 lg:order-2 relative flex justify-center">
              <div className="relative w-full max-w-md">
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

      {/* Features Section */}
      <section className="section bg-linen/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="display-md mb-6">What Makes Us <em className="font-accent italic text-amber">Special</em></h2>
            <p className="body-md text-slate-warm">
              We're more than just a gift shop — we're a community of creators and dreamers.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center p-8 bg-white border border-border">
                <div className="w-16 h-16 mx-auto mb-6 flex items-center justify-center border border-amber text-amber">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="heading-md mb-3">{feature.title}</h3>
                <p className="body-sm text-slate-warm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Section */}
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
              <h2 className="display-md text-cream mb-6">Visit Us</h2>
              <p className="body-lg text-cream/80 max-w-lg mx-auto mb-4">
                Between Elizabeth & Plaza Midwood
                <br />
                Charlotte, NC
              </p>
              <p className="text-cream/60 mb-8">
                Open Tuesday - Sunday, 11am - 6pm
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link href="/contact" className="btn btn-primary bg-amber border-amber hover:bg-amber-light hover:border-amber-light">
                  Get Directions
                </Link>
                <Link href="/category/all" className="btn btn-outline border-cream/30 text-cream hover:border-amber hover:text-amber">
                  Shop Online
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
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
        </div>
      </section>
    </>
  )
}