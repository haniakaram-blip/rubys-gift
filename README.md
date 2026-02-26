# Ruby's Gift - Next.js E-Commerce Storefront

A beautiful, self-hosted e-commerce storefront for Ruby's Gift, a local art and gift shop in Charlotte, NC featuring handcrafted treasures from over 100 local artists.

![Ruby's Gift](https://rubysgift.com/og-image.jpg)

## 🎨 Features

- **Beautiful Design System** - "Warm Artisan Elegance" theme with custom typography and colors
- **Full E-Commerce Functionality** - Product listings, cart, checkout flow
- **Artist Profiles** - Dedicated pages for each local artist
- **Category Browsing** - Filter products by category (Jewelry, Pottery, Art, Houseware, etc.)
- **Shopping Cart** - Persistent cart with Zustand state management
- **Responsive Design** - Mobile-first, works on all devices
- **SEO Optimized** - Meta tags, Open Graph, structured data
- **Fast Performance** - Next.js 14 with App Router, server components
- **Vercel Ready** - Deploy to Vercel with zero configuration

## 🚀 Quick Start

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/rubys-gifts/rubys-public-website.git
cd rubys-public-website/storefront

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
storefront/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx           # Homepage
│   │   ├── layout.tsx         # Root layout
│   │   ├── globals.css        # Global styles
│   │   ├── about/             # About page
│   │   ├── artists/           # Artists listing
│   │   ├── category/[slug]/   # Category pages
│   │   ├── checkout/          # Checkout flow
│   │   ├── product/[slug]/    # Product detail pages
│   │   └── submit/            # Artist submission form
│   ├── components/
│   │   ├── layout/            # Navigation, Footer
│   │   └── cart/              # Cart drawer
│   ├── lib/
│   │   ├── data.ts            # Mock product data
│   │   ├── store.ts           # Zustand cart store
│   │   └── utils.ts           # Utility functions
│   └── types/
│       └── index.ts           # TypeScript types
├── public/                     # Static assets
├── tailwind.config.ts         # Tailwind configuration
├── next.config.js             # Next.js configuration
└── package.json
```

## 🎨 Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Espresso | `#2C2420` | Primary text, buttons |
| Amber | `#C4956A` | Accent color, links |
| Burnished | `#8B6F4E` | Secondary accent |
| Cream | `#FAF6F1` | Background |
| Linen | `#F5F0E8` | Alternate background |

### Typography

- **Display**: Cormorant Garamond - Headlines and hero text
- **Body**: Jost - Body text and UI elements
- **Accent**: Playfair Display - Italic accents

## 🛒 E-Commerce Features

### Current Implementation

- ✅ Product catalog with categories
- ✅ Product detail pages with variants
- ✅ Shopping cart (Zustand with persistence)
- ✅ Cart drawer with quantity controls
- ✅ Multi-step checkout flow
- ✅ Local pickup option
- ✅ Tax calculation (NC sales tax)
- ✅ Free shipping threshold ($75)

### Future Integration (MedusaJS)

This storefront is designed to integrate with [MedusaJS](https://medusajs.com/) for a full self-hosted e-commerce backend:

1. **Product Management** - Add/edit products via admin dashboard
2. **Order Management** - Process and track orders
3. **Payment Processing** - Stripe integration
4. **Inventory Tracking** - Stock management
5. **Customer Accounts** - User authentication
6. **Shipping Integration** - Real-time rates

## 🚢 Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Deploy automatically

### Environment Variables

Create a `.env.local` file for production:

```env
# MedusaJS Backend (when integrated)
NEXT_PUBLIC_MEDUSA_URL=https://your-medusa-instance.com

# Stripe (when integrated)
NEXT_PUBLIC_STRIPE_PUBLIC_KEY=pk_live_xxx
```

## 🔧 Customization

### Adding Products

Edit `src/lib/data.ts` to add products:

```typescript
{
  id: 'prod-new',
  title: 'New Product',
  handle: 'new-product',
  description: 'Product description',
  price: 45,
  category: categories[0],
  artist: artists[0],
  variants: [...],
  // ...
}
```

### Modifying Styles

- **Global styles**: `src/app/globals.css`
- **Tailwind config**: `tailwind.config.ts`
- **Component styles**: Tailwind classes in component files

## 📱 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, categories, featured artists |
| `/category/[slug]` | Product listing by category |
| `/product/[slug]` | Product detail page |
| `/artists` | All artists listing |
| `/artists/[slug]` | Individual artist profile |
| `/about` | About Ruby's Gift story |
| `/submit` | Artist submission form |
| `/checkout` | Multi-step checkout |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software for Ruby's Gift.

## 🙏 Acknowledgments

- Design inspired by artisan craftsmanship and Southern hospitality
- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [Lucide](https://lucide.dev)
- State management with [Zustand](https://zustand-demo.pmnd.rs/)

---

Made with ❤️ in Charlotte, NC