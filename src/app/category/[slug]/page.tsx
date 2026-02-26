import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, SlidersHorizontal } from 'lucide-react'
import { categories, getProductsByCategory, getCategoryByHandle } from '@/lib/data'
import { formatPrice } from '@/lib/utils'

interface CategoryPageProps {
  params: { slug: string }
}

export async function generateStaticParams() {
  return [
    { slug: 'all' },
    ...categories.map((category) => ({
      slug: category.handle,
    })),
  ]
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = getCategoryByHandle(params.slug)
  
  if (!category && params.slug !== 'all') {
    return { title: 'Category Not Found' }
  }

  const title = params.slug === 'all' 
    ? 'All Products' 
    : category?.name || 'Products'

  return {
    title,
    description: category?.description || 'Browse our collection of handcrafted treasures from local artists.',
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryByHandle(params.slug)
  const products = getProductsByCategory(params.slug)

  if (!category && params.slug !== 'all') {
    notFound()
  }

  const title = params.slug === 'all' 
    ? 'All Products' 
    : category?.name

  return (
    <>
      {/* Page Header */}
      <header className="page-header">
        <div className="container">
          <span className="label mb-4 block">Our Collections</span>
          <h1 className="display-lg mb-4">{title}</h1>
          <p className="body-md text-slate-warm max-w-lg mx-auto">
            {category?.description || 'Browse our complete collection of handcrafted treasures from local artists.'}
          </p>
        </div>
      </header>

      {/* Products Section */}
      <section className="section">
        <div className="container">
          {/* Filter Bar */}
          <div className="filter-bar">
            <span className="text-sm text-muted tracking-wide">Filter by:</span>
            <div className="flex flex-wrap gap-2">
              <Link 
                href="/category/all" 
                className={`filter-btn ${params.slug === 'all' ? 'active' : ''}`}
              >
                All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.handle}
                  href={`/category/${cat.handle}`}
                  className={`filter-btn ${params.slug === cat.handle ? 'active' : ''}`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {products.length > 0 ? (
            <div className="product-grid">
              {products.map((product) => (
                <Link
                  key={product.id}
                  href={`/product/${product.handle}`}
                  className="card group"
                >
                  {/* Product Image */}
                  <div className="aspect-square bg-linen relative overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-slow">
                      <span className="text-5xl opacity-50">
                        {product.category.handle === 'jewelry' && '💎'}
                        {product.category.handle === 'pottery-ceramics' && '🏺'}
                        {product.category.handle === 'art-paintings' && '🎨'}
                        {product.category.handle === 'houseware' && '🕯️'}
                        {product.category.handle === 'knick-knacks' && '🎁'}
                      </span>
                    </div>
                    {/* Quick add indicator */}
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="bg-espresso text-cream text-xs px-3 py-2 tracking-wider uppercase">
                        View Details
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="card-body">
                    <span className="text-xs tracking-widest uppercase text-muted mb-1">
                      {product.artist.name}
                    </span>
                    <h3 className="heading-md mb-2">{product.title}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-amber tracking-wide">
                        {formatPrice(product.price)}
                      </span>
                      {product.compareAtPrice && (
                        <span className="text-sm text-muted line-through">
                          {formatPrice(product.compareAtPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="body-lg text-slate-warm mb-6">
                No products found in this category.
              </p>
              <Link href="/category/all" className="btn btn-outline">
                View All Products
              </Link>
            </div>
          )}

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <p className="body-md text-slate-warm mb-4">
              Can't find what you're looking for?
            </p>
            <Link href="/contact" className="btn btn-ghost">
              Contact Us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}