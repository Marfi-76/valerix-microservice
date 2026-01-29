# Valerix Frontend - Customer Web App

Modern e-commerce frontend built with Next.js, TypeScript, and Tailwind CSS.

## ✨ Features Implemented

- ✅ Modern glassmorphic UI with dark theme
- ✅ Product catalog with grid layout
- ✅ Shopping cart with Zustand state management
- ✅ Smooth animations with Framer Motion
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ TypeScript for type safety
- ✅ API integration ready
- ✅ Reusable component library

## 🎨 Components Built

### UI Components
- `Button` - Multi-variant button with loading states
- `Card` - Glass morphism and solid variants
- `Input` - Form input with label and error states
- `Badge` - Status indicators

### Feature Components
- `ProductCard` - Interactive product card with animations
  - Hover effects
  - Quick add to cart
  - Wishlist toggle
  - Stock indicators
  - Discount badges

## 🚀 Quick Start

### Prerequisites

**Important**: Next.js 16 requires Node.js >= 20.9.0

#### Option 1: Upgrade Node.js (Recommended)

```bash
# Using nvm
nvm install 20
nvm use 20

# Or download from https://nodejs.org/
```

#### Option 2: Use Next.js 15 (If you can't upgrade)

```bash
# In frontend-customer directory
npm install next@15 react@19 react-dom@19
```

### Installation & Running

```bash
# Navigate to project
cd /home/marfi/Desktop/New\ Folder/valerix-microservice/frontend-customer

# Install dependencies (if not done)
npm install

# Start development server
npm run dev
```

The app will be available at **http://localhost:3000**

## 📁 Project Structure

```
frontend-customer/
├── src/
│   ├── app/                  # Next.js app directory
│   │   ├── layout.tsx        # Root layout
│   │   ├── page.tsx          # Homepage
│   │   └── globals.css       # Global styles
│   ├── components/
│   │   ├── ui/               # Base UI components
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── Badge.tsx
│   │   └── features/         # Feature components
│   │       └── ProductCard.tsx
│   ├── lib/
│   │   ├── utils.ts          # Utility functions
│   │   └── api/              # API services
│   │       ├── client.ts
│   │       └── orderService.ts
│   ├── store/
│   │   └── cartStore.ts      # Zustand shopping cart
│   └── styles/
│       └── design-tokens.css # Design system
├── .env.local                # Environment variables
└── tailwind.config.ts        # Tailwind configuration
```

## 🎨 Design System

### Colors

```css
Primary: #6366f1 (Purple)
Secondary: #06b6d4 (Cyan)
Success: #10b981 (Green)
Warning: #f59e0b (Amber)
Error: #ef4444 (Red)
```

### Typography

- Font: Inter (Google Fonts)
- Headings: 600-700 weight
- Body: 400 weight

## 🔌 Backend Connection

The frontend is configured to connect to:
- **Order Service**: http://localhost:3000
- **Inventory Service**: http://localhost:3002

Make sure your backend services are running before testing API calls.

### Start Backend Services

```bash
# Terminal 1 - Order Service
cd /home/marfi/Desktop/New\ Folder/valerix-microservice/services/order-service
npm run dev

# Terminal 2 - Inventory Service
cd /home/marfi/Desktop/New\ Folder/valerix-microservice/services/inventory-service
npm run dev

# Terminal 3 (optional) - Infrastructure
cd /home/marfi/Desktop/New\ Folder/valerix-microservice/infrastructure/docker
docker-compose up -d
```

## 🛍️ Shopping Cart

The shopping cart uses Zustand for state management with localStorage persistence:

```typescript
import { useCartStore } from '@/store/cartStore';

// In your component
const addToCart = useCartStore((state) => state.addItem);
const totalItems = useCartStore((state) => state.getTotalItems());
const totalPrice = useCartStore((state) => state.getTotalPrice());
```

## 📱 Pages Implemented

1. **Homepage** (`/`)
   - Hero section
   - Featured categories
   - Product grid with mock data
   - Responsive header with cart counter

## ⏭️ Next Steps

### To Complete (Following Sprint Plan):

1. **Product Detail Page** (`/products/[id]`)
2. **Shopping Cart Page** (`/cart`)
3. **Checkout Flow** (`/checkout`)
4. **User Dashboard** (`/account`)
5. **Order Tracking** (`/orders/[id]`)

### Add Real API Integration:

Replace mock data in `page.tsx` with:

```typescript
import { useQuery } from '@tanstack/react-query';

const { data: products } = useQuery({
  queryKey: ['products'],
  queryFn: async () => {
    const response = await fetch('http://localhost:3002/api/inventory');
    return response.json();
  },
});
```

## 🎯 Available Scripts

```bash
npm run dev         # Start development server
npm run build       # Build for production
npm run start       # Start production server
npm run lint        # Run ESLint
```

## 🐛 Troubleshooting

### Node.js Version Error

**Error**: "Node.js version >=20.9.0 is required"

**Solution**: Upgrade Node.js to version 20+
```bash
nvm install 20
nvm use 20
```

### Port 3000 Already in Use

**Solution**: Use a different port
```bash
PORT=3001 npm run dev
```

Or kill the process using port 3000:
```bash
lsof -ti:3000 | xargs kill -9
```

### CORS Errors

Make sure backend services have CORS configured:
```javascript
// In backend services
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
}));
```

## 📸 Screenshots

The app features:
- ✨ Glassmorphic cards with backdrop blur
- 🎨 Beautiful gradient backgrounds
- ⚡ Smooth hover animations
- 📱 Fully responsive design
- 🌙 Dark theme optimized

## 🚀 Deployment

When ready to deploy:

```bash
# Build for production
npm run build

# Deploy to Vercel (recommended)
npm install -g vercel
vercel --prod
```

## 📚 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: Zustand
- **Data Fetching**: TanStack Query (React Query)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

---

**Status**: ✅ Foundation Complete  
**Next**: Continue with Sprint 1 tasks (Product detail page, cart, checkout)

Need help? Check the [Implementation Plan](../../brain/.../frontend_implementation_plan.md)
