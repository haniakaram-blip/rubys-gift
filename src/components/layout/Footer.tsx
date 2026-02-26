import Link from 'next/link'
import { Instagram, Facebook } from 'lucide-react'

const shopLinks = [
  { name: 'Houseware', href: '/category/houseware' },
  { name: 'Art & Paintings', href: '/category/art-paintings' },
  { name: 'Jewelry', href: '/category/jewelry' },
  { name: 'Pottery & Ceramics', href: '/category/pottery-ceramics' },
  { name: 'Knick Knacks & Gifts', href: '/category/knick-knacks' },
]

const aboutLinks = [
  { name: 'Our Story', href: '/about' },
  { name: 'Artists', href: '/artists' },
  { name: 'Submit Your Art', href: '/submit' },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-espresso text-cream">
      {/* Top Section */}
      <div className="py-16 md:py-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex flex-col mb-6">
                <span className="font-display font-normal text-xl text-cream leading-tight">
                  Ruby's Gift
                </span>
                <span className="font-body font-light text-xs tracking-wider text-cream/60 uppercase">
                  Local Art & Gifts
                </span>
              </Link>
              <p className="body-sm text-cream/70 mb-6">
                A curated collection of handcrafted treasures from over 100 local artists in Charlotte, NC.
              </p>
              <div className="flex gap-4">
                <a
                  href="https://instagram.com/rubysgift"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-cream/20 text-cream hover:border-amber hover:text-amber transition-colors duration-fast"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href="https://facebook.com/rubysgift"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 flex items-center justify-center border border-cream/20 text-cream hover:border-amber hover:text-amber transition-colors duration-fast"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Shop Links */}
            <div>
              <h4 className="heading-sm text-cream mb-6">Shop</h4>
              <ul className="space-y-3">
                {shopLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/70 hover:text-amber transition-colors duration-fast"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* About Links */}
            <div>
              <h4 className="heading-sm text-cream mb-6">About</h4>
              <ul className="space-y-3">
                {aboutLinks.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-cream/70 hover:text-amber transition-colors duration-fast"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="heading-sm text-cream mb-6">Visit Us</h4>
              <address className="not-italic text-sm text-cream/70 space-y-3">
                <p>
                  Between Elizabeth & Plaza Midwood
                  <br />
                  Charlotte, NC
                </p>
                <p>
                  <a
                    href="mailto:hello@rubysgift.com"
                    className="text-amber hover:text-amber-light transition-colors"
                  >
                    hello@rubysgift.com
                  </a>
                </p>
              </address>
              <Link href="/contact" className="btn btn-outline btn-sm mt-6 border-cream/30 text-cream hover:border-amber hover:text-amber">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-cream/10 py-8">
        <div className="container">
          <p className="text-center text-sm text-cream/50">
            © {currentYear} Ruby's Gift. All rights reserved. Made with{' '}
            <span className="text-amber">♥</span> in Charlotte, NC.
          </p>
        </div>
      </div>
    </footer>
  )
}