'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ChevronDown, Menu, X, ShoppingBag, Search, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const categories = [
  { name: 'Houseware', href: '/category/houseware' },
  { name: 'Art & Paintings', href: '/category/art-paintings' },
  { name: 'Jewelry', href: '/category/jewelry' },
  { name: 'Pottery & Ceramics', href: '/category/pottery-ceramics' },
  { name: 'Knick Knacks & Gifts', href: '/category/knick-knacks' },
]

const navigation = [
  { name: 'Shop', href: '#', hasDropdown: true },
  { name: 'Artists', href: '/artists' },
  { name: 'Submit Your Art', href: '/submit' },
  { name: 'Our Story', href: '/about' },
]

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50',
        'bg-cream/95 backdrop-blur-md',
        'border-b border-border',
        'transition-all duration-normal ease-out',
        scrolled && 'shadow-md'
      )}
    >
      <div className="container-wide">
        <div className="flex items-center justify-between h-16 md:h-20 px-6">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span className="font-display font-normal text-lg text-primary leading-tight">
              Ruby's Gift
            </span>
            <span className="font-body font-light text-xs tracking-wider text-muted uppercase">
              Local Art & Gifts
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              {navigation.map((item) => (
                <li key={item.name} className="relative group">
                  {item.hasDropdown ? (
                    <button
                      className="flex items-center gap-1 font-body font-normal text-sm tracking-wide text-foreground hover:text-amber transition-colors duration-fast"
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      {item.name}
                      <ChevronDown className="w-3 h-3 transition-transform duration-fast group-hover:rotate-180" />
                    </button>
                  ) : (
                    <Link
                      href={item.href}
                      className="font-body font-normal text-sm tracking-wide text-foreground hover:text-amber transition-colors duration-fast"
                    >
                      {item.name}
                    </Link>
                  )}

                  {/* Dropdown */}
                  {item.hasDropdown && (
                    <div
                      className={cn(
                        'absolute top-full left-1/2 -translate-x-1/2 pt-2',
                        'min-w-[180px]',
                        'transition-all duration-fast ease-out',
                        dropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                      )}
                      onMouseEnter={() => setDropdownOpen(true)}
                      onMouseLeave={() => setDropdownOpen(false)}
                    >
                      <div className="bg-white border border-border shadow-lg py-2">
                        {categories.map((category) => (
                          <Link
                            key={category.name}
                            href={category.href}
                            className="block px-6 py-2 font-body font-light text-sm text-foreground hover:bg-cream hover:text-amber transition-colors duration-fast"
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <button className="p-2 text-foreground hover:text-amber transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 text-foreground hover:text-amber transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button className="p-2 text-foreground hover:text-amber transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber text-white text-xs rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden fixed inset-0 top-16 bg-cream z-40',
          'transition-transform duration-normal ease-out',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="container p-6">
          <ul className="space-y-0">
            {navigation.map((item) => (
              <li key={item.name} className="border-b border-border">
                {item.hasDropdown ? (
                  <div>
                    <button
                      className="w-full flex items-center justify-between py-4 font-body font-normal text-base"
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                    >
                      {item.name}
                      <ChevronDown
                        className={cn(
                          'w-4 h-4 transition-transform',
                          dropdownOpen && 'rotate-180'
                        )}
                      />
                    </button>
                    {dropdownOpen && (
                      <div className="pb-4 pl-4 space-y-2">
                        {categories.map((category) => (
                          <Link
                            key={category.name}
                            href={category.href}
                            className="block py-2 font-body font-light text-sm text-foreground hover:text-amber"
                            onClick={() => setIsOpen(false)}
                          >
                            {category.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href={item.href}
                    className="block py-4 font-body font-normal text-base"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          {/* Mobile Actions */}
          <div className="flex items-center justify-center gap-6 mt-8 pt-8 border-t border-border">
            <button className="p-3 border border-border rounded-full">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-3 border border-border rounded-full">
              <User className="w-5 h-5" />
            </button>
            <button className="p-3 border border-border rounded-full relative">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-amber text-white text-xs rounded-full flex items-center justify-center">
                0
              </span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}