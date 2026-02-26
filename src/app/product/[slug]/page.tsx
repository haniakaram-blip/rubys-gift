import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Minus, Plus, Heart, Share2, Truck, Shield, RotateCcw } from 'lucide-react'
import { getProductByHandle, getProductsByCategory } from '@/lib/data'
import { formatPrice, cn } from '@/lib/utils'

interface ProductPageProps {
  params: { slug: string }
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductByHandle(params.slug)
  
  if (!product) {
    return { title: 'Product Not Found' }
  }

  return {
    title: product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.images.map(img => ({
        url: img.url,
        width: img.width,
        height: img.height,
        alt: img.alt,
      })),
    },
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductByHandle(params.slug)

  if (!product) {
    notFound()
  }

  const relatedProducts = getProductsByCategory(product.category.handle)
    .filter(p => p.id !== product.id)
    .slice(0, 4)

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-linen/50 py-4">
        <div className="container">
          <nav className="flex items-center gap-2 text-sm">
            <Link href="/" className="text-muted hover:text-amber transition-colors">
              Home
            </Link>
            <span className="text-muted">/</span>
            <Link href="/category/all" className="text-muted hover:text-amber transition-colors">
              Shop
            </Link>
            <span className="text-muted">/</span>
            <Link 
              href={`/category/${product.category.handle}`} 
              className="text-muted hover:text-amber transition-colors"
            >
              {product.category.name}
            </Link>
            <span className="text-muted">/</span>
            <span className="text-foreground">{product.title}</span>
          </nav>
        </div>
      </div>

      {/* Product Section */}
      <section className="section">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-linen border border-border flex items-center justify-center">
                <span className="text-8xl opacity-50">
                  {product.category.handle === 'jewelry' && '💎'}
                  {product.category.handle === 'pottery-ceramics' && '🏺'}
                  {product.category.handle === 'art-paintings' && '🎨'}
                  {product.category.handle === 'houseware' && '🕯️'}
                  {product.category.handle === 'knick-knacks' && '🎁'}
                </span>
              </div>
              {/* Thumbnail Grid */}
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div 
                    key={i} 
                    className="aspect-square bg-linen border border-border cursor-pointer hover:border-amber transition-colors"
                  />
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Artist */}
              <Link 
                href={`/artists/${product.artist.handle}`}
                className="text-xs tracking-widest uppercase text-muted hover:text-amber transition-colors"
              >
                By {product.artist.name}
              </Link>

              {/* Title */}
              <h1 className="display-md mt-2 mb-4">{product.title}</h1>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl text-amber font-display">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-lg text-muted line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="body-md text-slate-warm mb-8">
                {product.description}
              </p>

              {/* Variants */}
              {product.variants.length > 1 && (
                <div className="mb-6">
                  <label className="form-label">Select Option</label>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        className={cn(
                          'px-4 py-2 border text-sm transition-all',
                          variant.inStock 
                            ? 'border-border hover:border-amber hover:text-amber' 
                            : 'border-border bg-cream-dark text-muted cursor-not-allowed'
                        )}
                        disabled={!variant.inStock}
                      >
                        {variant.title}
                        {!variant.inStock && ' (Out of Stock)'}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <label className="form-label">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border">
                    <button className="p-3 hover:bg-cream transition-colors">
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center">1</span>
                    <button className="p-3 hover:bg-cream transition-colors">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-muted">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-4 mb-8">
                <button className="btn btn-primary flex-1 min-w-[200px]">
                  Add to Cart
                </button>
                <button className="btn btn-outline p-4" aria-label="Add to wishlist">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="btn btn-outline p-4" aria-label="Share">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Features */}
              <div className="space-y-4 pt-8 border-t border-border">
                <div className="flex items-center gap-4">
                  <Truck className="w-5 h-5 text-amber" />
                  <span className="text-sm">Free local pickup in Charlotte, NC</span>
                </div>
                <div className="flex items-center gap-4">
                  <Shield className="w-5 h-5 text-amber" />
                  <span className="text-sm">Handcrafted with love by local artists</span>
                </div>
                <div className="flex items-center gap-4">
                  <RotateCcw className="w-5 h-5 text-amber" />
                  <span className="text-sm">Supports local artist community</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section bg-linen/50">
          <div className="container">
            <div className="flex items-center justify-between mb-12">
              <h2 className="heading-lg">You May Also Like</h2>
              <Link 
                href={`/category/${product.category.handle}`}
                className="btn btn-ghost"
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  href={`/product/${relatedProduct.handle}`}
                  className="card group"
                >
                  <div className="aspect-square bg-linen relative overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-slow">
                      <span className="text-4xl opacity-50">
                        {relatedProduct.category.handle === 'jewelry' && '💎'}
                        {relatedProduct.category.handle === 'pottery-ceramics' && '🏺'}
                        {relatedProduct.category.handle === 'art-paintings' && '🎨'}
                        {relatedProduct.category.handle === 'houseware' && '🕯️'}
                        {relatedProduct.category.handle === 'knick-knacks' && '🎁'}
                      </span>
                    </div>
                  </div>
                  <div className="card-body">
                    <span className="text-xs tracking-widest uppercase text-muted mb-1">
                      {relatedProduct.artist.name}
                    </span>
                    <h3 className="heading-md mb-2">{relatedProduct.title}</h3>
                    <span className="text-sm text-amber tracking-wide">
                      {formatPrice(relatedProduct.price)}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}