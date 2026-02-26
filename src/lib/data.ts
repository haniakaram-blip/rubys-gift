import { Product, Category, Artist } from '@/types'

// Mock Categories
export const categories: Category[] = [
  {
    id: 'cat-1',
    name: 'Houseware',
    handle: 'houseware',
    description: 'Candles, soaps, bath products & home essentials',
    productCount: 24,
  },
  {
    id: 'cat-2',
    name: 'Art & Paintings',
    handle: 'art-paintings',
    description: 'Watercolors, abstracts, landscapes, prints & wall art',
    productCount: 36,
  },
  {
    id: 'cat-3',
    name: 'Jewelry',
    handle: 'jewelry',
    description: 'Beaded, crystal, costume & handcrafted pieces',
    productCount: 48,
  },
  {
    id: 'cat-4',
    name: 'Pottery & Ceramics',
    handle: 'pottery-ceramics',
    description: 'Mugs, bowls, platters, sculptures & Raku pottery',
    productCount: 32,
  },
  {
    id: 'cat-5',
    name: 'Knick Knacks & Gifts',
    handle: 'knick-knacks',
    description: 'Cards, ornaments, dolls, prints & small treasures',
    productCount: 56,
  },
]

// Mock Artists
export const artists: Artist[] = [
  {
    id: 'artist-1',
    name: 'Herb Dickenson',
    handle: 'herb-dickenson',
    bio: 'Herb creates stunning landscape paintings inspired by the North Carolina mountains and coastline.',
    categories: ['paintings'],
    productCount: 12,
    location: 'Charlotte, NC',
  },
  {
    id: 'artist-2',
    name: 'David Matthews',
    handle: 'david-matthews',
    bio: 'David specializes in functional pottery with unique glazes and organic forms.',
    categories: ['pottery'],
    productCount: 18,
    location: 'Asheville, NC',
  },
  {
    id: 'artist-3',
    name: 'Scott Partridge',
    handle: 'scott-partridge',
    bio: 'Scott creates whimsical animal art prints and greeting cards.',
    categories: ['paintings', 'cards'],
    productCount: 24,
    location: 'Charlotte, NC',
  },
  {
    id: 'artist-4',
    name: 'Vivian Coleman',
    handle: 'vivian-coleman',
    bio: 'Vivian paints beautiful watercolor notecards and designs custom mugs.',
    categories: ['paintings', 'cards'],
    productCount: 16,
    location: 'Davidson, NC',
  },
  {
    id: 'artist-5',
    name: 'Patricia',
    handle: 'patricia',
    bio: 'Founder of Ruby\'s Gift, Patricia creates handcrafted jewelry and artisan candles.',
    categories: ['jewelry', 'houseware'],
    productCount: 28,
    location: 'Charlotte, NC',
  },
  {
    id: 'artist-6',
    name: 'Susan J',
    handle: 'susan-j',
    bio: 'Susan designs stunning crystal bracelets and healing jewelry.',
    categories: ['jewelry'],
    productCount: 15,
    location: 'Charlotte, NC',
  },
  {
    id: 'artist-7',
    name: 'Diana Pike',
    handle: 'diana-pike',
    bio: 'Diana creates small-batch soy candles and luxurious bath products.',
    categories: ['houseware'],
    productCount: 20,
    location: 'Matthews, NC',
  },
  {
    id: 'artist-8',
    name: 'Regine Bechtler',
    handle: 'regine-bechtler',
    bio: 'Regine specializes in Raku pottery with stunning metallic finishes.',
    categories: ['pottery'],
    productCount: 14,
    location: 'Charlotte, NC',
  },
]

// Mock Products
export const products: Product[] = [
  // Jewelry
  {
    id: 'prod-1',
    title: 'Beaded Earrings',
    handle: 'beaded-earrings',
    description: 'Handcrafted beaded earrings with intricate patterns. Each pair is unique and made with love by Patricia.',
    price: 32,
    images: [
      { id: 'img-1', url: '/products/earrings-1.jpg', alt: 'Beaded Earrings', width: 600, height: 600 },
    ],
    category: categories[2],
    artist: artists[4],
    variants: [
      { id: 'var-1a', title: 'Blue', price: 32, inStock: true, options: { color: 'Blue' } },
      { id: 'var-1b', title: 'Green', price: 32, inStock: true, options: { color: 'Green' } },
      { id: 'var-1c', title: 'Amber', price: 32, inStock: false, options: { color: 'Amber' } },
    ],
    tags: ['earrings', 'beaded', 'handmade'],
    featured: true,
    inStock: true,
    createdAt: '2024-01-15',
  },
  {
    id: 'prod-2',
    title: 'Crystal Bracelet',
    handle: 'crystal-bracelet',
    description: 'Beautiful crystal bracelet with healing properties. Each crystal is carefully selected for quality.',
    price: 45,
    images: [
      { id: 'img-2', url: '/products/bracelet-1.jpg', alt: 'Crystal Bracelet', width: 600, height: 600 },
    ],
    category: categories[2],
    artist: artists[5],
    variants: [
      { id: 'var-2a', title: 'Amethyst', price: 45, inStock: true, options: { stone: 'Amethyst' } },
      { id: 'var-2b', title: 'Rose Quartz', price: 45, inStock: true, options: { stone: 'Rose Quartz' } },
    ],
    tags: ['bracelet', 'crystal', 'healing'],
    featured: true,
    inStock: true,
    createdAt: '2024-01-20',
  },
  {
    id: 'prod-3',
    title: 'Statement Earrings',
    handle: 'statement-earrings',
    description: 'Bold statement earrings perfect for special occasions. Lightweight and comfortable.',
    price: 38,
    images: [
      { id: 'img-3', url: '/products/earrings-2.jpg', alt: 'Statement Earrings', width: 600, height: 600 },
    ],
    category: categories[2],
    artist: artists[4],
    variants: [
      { id: 'var-3a', title: 'Gold', price: 38, inStock: true, options: { color: 'Gold' } },
    ],
    tags: ['earrings', 'statement', 'gold'],
    featured: false,
    inStock: true,
    createdAt: '2024-02-01',
  },
  // Pottery
  {
    id: 'prod-4',
    title: 'Ceramic Mug',
    handle: 'ceramic-mug',
    description: 'Hand-thrown ceramic mug with unique glaze patterns. Perfect for your morning coffee.',
    price: 28,
    images: [
      { id: 'img-4', url: '/products/mug-1.jpg', alt: 'Ceramic Mug', width: 600, height: 600 },
    ],
    category: categories[3],
    artist: artists[1],
    variants: [
      { id: 'var-4a', title: 'Speckled White', price: 28, inStock: true, options: { glaze: 'Speckled White' } },
      { id: 'var-4b', title: 'Ocean Blue', price: 28, inStock: true, options: { glaze: 'Ocean Blue' } },
    ],
    tags: ['mug', 'ceramic', 'pottery'],
    featured: true,
    inStock: true,
    createdAt: '2024-01-10',
  },
  {
    id: 'prod-5',
    title: 'Raku Vase',
    handle: 'raku-vase',
    description: 'Stunning Raku-fired vase with metallic copper accents. A true work of art.',
    price: 125,
    images: [
      { id: 'img-5', url: '/products/vase-1.jpg', alt: 'Raku Vase', width: 600, height: 600 },
    ],
    category: categories[3],
    artist: artists[7],
    variants: [
      { id: 'var-5a', title: 'Default', price: 125, inStock: true, options: {} },
    ],
    tags: ['vase', 'raku', 'sculpture'],
    featured: true,
    inStock: true,
    createdAt: '2024-02-05',
  },
  // Art
  {
    id: 'prod-6',
    title: 'Mountain Landscape Print',
    handle: 'mountain-landscape-print',
    description: 'Beautiful mountain landscape print inspired by the Blue Ridge Mountains.',
    price: 65,
    images: [
      { id: 'img-6', url: '/products/print-1.jpg', alt: 'Mountain Landscape Print', width: 600, height: 600 },
    ],
    category: categories[1],
    artist: artists[0],
    variants: [
      { id: 'var-6a', title: '8x10', price: 65, inStock: true, options: { size: '8x10' } },
      { id: 'var-6b', title: '11x14', price: 85, inStock: true, options: { size: '11x14' } },
      { id: 'var-6c', title: '16x20', price: 120, inStock: true, options: { size: '16x20' } },
    ],
    tags: ['print', 'landscape', 'mountains'],
    featured: true,
    inStock: true,
    createdAt: '2024-01-25',
  },
  // Houseware
  {
    id: 'prod-7',
    title: 'Soy Candle - Lavender Dreams',
    handle: 'soy-candle-lavender',
    description: 'Hand-poured soy candle with calming lavender scent. Burns clean for 40+ hours.',
    price: 24,
    images: [
      { id: 'img-7', url: '/products/candle-1.jpg', alt: 'Lavender Soy Candle', width: 600, height: 600 },
    ],
    category: categories[0],
    artist: artists[6],
    variants: [
      { id: 'var-7a', title: 'Small (8oz)', price: 24, inStock: true, options: { size: 'Small (8oz)' } },
      { id: 'var-7b', title: 'Large (12oz)', price: 32, inStock: true, options: { size: 'Large (12oz)' } },
    ],
    tags: ['candle', 'soy', 'lavender'],
    featured: false,
    inStock: true,
    createdAt: '2024-02-10',
  },
  {
    id: 'prod-8',
    title: 'Artisan Soap Set',
    handle: 'artisan-soap-set',
    description: 'Set of 3 handcrafted soaps with natural ingredients and essential oils.',
    price: 18,
    images: [
      { id: 'img-8', url: '/products/soap-1.jpg', alt: 'Artisan Soap Set', width: 600, height: 600 },
    ],
    category: categories[0],
    artist: artists[6],
    variants: [
      { id: 'var-8a', title: 'Botanical', price: 18, inStock: true, options: { scent: 'Botanical' } },
      { id: 'var-8b', title: 'Citrus', price: 18, inStock: true, options: { scent: 'Citrus' } },
    ],
    tags: ['soap', 'natural', 'gift'],
    featured: false,
    inStock: true,
    createdAt: '2024-02-15',
  },
]

// Helper functions
export function getProductByHandle(handle: string): Product | undefined {
  return products.find(p => p.handle === handle)
}

export function getProductsByCategory(categoryHandle: string): Product[] {
  if (categoryHandle === 'all') return products
  return products.filter(p => p.category.handle === categoryHandle)
}

export function getProductsByArtist(artistHandle: string): Product[] {
  return products.filter(p => p.artist.handle === artistHandle)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.featured)
}

export function getArtistByHandle(handle: string): Artist | undefined {
  return artists.find(a => a.handle === handle)
}

export function getCategoryByHandle(handle: string): Category | undefined {
  return categories.find(c => c.handle === handle)
}