# Pitchnthread - E-commerce Website

A modern e-commerce website built with Next.js 14, TypeScript, TailwindCSS, and Zustand for football jersey sales.

## Features

- **Product Grid**: 5-column responsive grid displaying all products
- **Product Details**: Modal/detail view with size selection and add to cart
- **Shopping Cart**: Drawer with item management and total calculation
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **State Management**: Global cart state with Zustand
- **TypeScript**: Full type safety throughout the application

## Tech Stack

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **TailwindCSS** for styling
- **Zustand** for state management
- **Lucide React** for icons
- **Radix UI** for accessible components

## Project Structure

```
app/
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── button.tsx
│   │   ├── drawer.tsx
│   │   └── modal.tsx
│   ├── ProductCard.tsx     # Individual product card
│   ├── ProductGrid.tsx     # Product grid wrapper
│   ├── ProductDetail.tsx   # Product detail view
│   ├── Navbar.tsx          # Top navigation
│   ├── CartDrawer.tsx      # Shopping cart drawer
│   ├── SizeSelector.tsx    # Size selection component
│   └── AddToCartButton.tsx # Add to cart functionality
├── product/[id]/
│   └── page.tsx            # Dynamic product detail page
├── globals.css             # Global styles
├── layout.tsx              # Root layout
└── page.tsx                # Landing page

lib/
├── products.ts             # Product data
└── utils.ts                # Utility functions

store/
└── cart.ts                 # Zustand cart store

public/assets/              # Product images
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Overview

### Landing Page
- Displays all products in a responsive grid
- Product names derived from image filenames
- Click on any product to view details

### Product Detail Page
- Large product image display
- Size selection (S, M, L, XL)
- Add to cart functionality
- Price display

### Shopping Cart
- Cart icon with item count in navbar
- Drawer slides in from right
- Quantity controls for each item
- Remove items functionality
- Total price calculation

### State Management
- Global cart state managed with Zustand
- Persistent cart across page navigation
- Optimistic updates for better UX

## Customization

- **Products**: Add new products by updating `lib/products.ts`
- **Styling**: Modify TailwindCSS classes throughout components
- **Cart Logic**: Update cart behavior in `store/cart.ts`
- **UI Components**: Customize Shadcn UI components in `app/components/ui/`

## Build for Production

```bash
npm run build
npm start
```

The application is now ready for deployment to any platform that supports Next.js.


