# ☕ Luxury Coffee Shop E-commerce Website

A modern, responsive e-commerce platform for a luxury coffee shop featuring premium coffee, artisanal pastries, and exclusive merchandise. Built with React, TypeScript, and Tailwind CSS.

![Luxury Coffee Shop](https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg)

## ✨ Features

### 🛍️ **E-commerce Functionality**
- **Product Catalog** with filtering and search
- **Shopping Cart** with persistent state
- **Checkout System** with order management
- **Product Details** with reviews and ratings
- **Category Filtering** (Coffee, Tea, Pastries, Accessories, etc.)

### 🎨 **User Experience**
- **Dark/Light Mode** toggle with persistent theme
- **Responsive Design** for all devices
- **Smooth Animations** using Framer Motion
- **Modern UI** with luxury coffee theme
- **Loading States** and error handling

### 📱 **Technical Features**
- **TypeScript** for type safety
- **React Router** for client-side routing
- **Zustand** for state management
- **Tailwind CSS** for styling
- **Vite** for fast development and building

## 🚀 Live Demo

[![Netlify Status](https://api.netlify.com/api/v1/badges/your-badge-id/deploy-status)](https://your-app-name.netlify.app)

**Visit the live site:** [Luxury Coffee Shop](https://your-app-name.netlify.app)

## 📸 Screenshots

### Homepage
![Homepage](https://images.pexels.com/photos/1238929/pexels-photo-1238929.jpeg)

### Product Catalog
![Product Catalog](https://images.pexels.com/photos/1695052/pexels-photo-1695052.jpeg)

### Shopping Cart
![Shopping Cart](https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg)

### Product Details
![Product Details](https://images.pexels.com/photos/894695/pexels-photo-894695.jpeg)

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3.1 | UI Framework |
| **TypeScript** | 5.5.3 | Type Safety |
| **Vite** | 5.4.2 | Build Tool |
| **Tailwind CSS** | 3.4.1 | Styling |
| **Framer Motion** | 12.23.12 | Animations |
| **React Router** | 7.7.1 | Routing |
| **Zustand** | 5.0.7 | State Management |
| **Lucide React** | 0.536.0 | Icons |

## 📁 Project Structure

```
LuxeCafe---Luxury-Cofee-Shop/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Cart.tsx        # Shopping cart component
│   │   ├── Footer.tsx      # Footer component
│   │   ├── Header.tsx      # Navigation header
│   │   ├── LoadingSpinner.tsx
│   │   └── ProductCard.tsx # Product display card
│   ├── data/               # Static data
│   │   ├── blog.ts         # Blog posts data
│   │   └── products.ts     # Product catalog data
│   ├── pages/              # Page components
│   │   ├── About.tsx       # About page
│   │   ├── Blog.tsx        # Blog listing
│   │   ├── BlogPost.tsx    # Individual blog post
│   │   ├── Checkout.tsx    # Checkout process
│   │   ├── Contact.tsx     # Contact form
│   │   ├── Home.tsx        # Landing page
│   │   ├── ProductDetails.tsx
│   │   └── Shop.tsx        # Product catalog
│   ├── store/              # State management
│   │   ├── cartStore.ts    # Shopping cart state
│   │   └── themeStore.ts   # Theme toggle state
│   ├── types/              # TypeScript definitions
│   │   └── index.ts        # Type definitions
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # App entry point
│   └── index.css           # Global styles
├── dist/                   # Production build
├── public/                 # Static assets
├── index.html              # HTML template
├── package.json            # Dependencies
├── tailwind.config.js      # Tailwind configuration
├── vite.config.ts          # Vite configuration
└── tsconfig.json           # TypeScript configuration
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (version 16 or higher)
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/LuxeCafe---Luxury-Cofee-Shop.git
   cd LuxeCafe---Luxury-Cofee-Shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
# or
yarn build
```

### Preview Production Build

```bash
npm run preview
# or
yarn preview
```

## 🎯 Key Features Explained

### 🛒 Shopping Cart System
- **Persistent State**: Cart items are saved in localStorage
- **Quantity Management**: Add, remove, and update quantities
- **Real-time Updates**: Cart updates instantly across all pages
- **Checkout Process**: Complete order flow with form validation

### 🎨 Theme System
- **Dark/Light Mode**: Toggle between themes
- **Persistent Theme**: User preference is saved
- **Smooth Transitions**: Animated theme switching
- **Consistent Styling**: All components adapt to theme

### 📱 Responsive Design
- **Mobile-First**: Optimized for mobile devices
- **Tablet Support**: Responsive layouts for tablets
- **Desktop Experience**: Enhanced features for larger screens
- **Touch-Friendly**: Optimized for touch interactions

### ⚡ Performance Optimizations
- **Code Splitting**: Lazy loading of components
- **Image Optimization**: Optimized product images
- **Bundle Optimization**: Minified production builds
- **Fast Loading**: Vite's fast development server

## 🎨 Design System

### Color Palette
- **Primary Gold**: `#D4AF37` - Luxury accent color
- **Dark Gray**: `#111827` - Text and backgrounds
- **Light Gray**: `#F9FAFB` - Light backgrounds
- **White**: `#FFFFFF` - Primary background

### Typography
- **Font Family**: Inter (system fallback)
- **Headings**: Bold weights for hierarchy
- **Body Text**: Regular weight for readability
- **Responsive Sizing**: Scales with screen size

### Components
- **Cards**: Elevated with shadows and rounded corners
- **Buttons**: Interactive with hover states
- **Forms**: Clean design with focus states
- **Navigation**: Sticky header with smooth transitions

## 📊 Product Categories

| Category | Description | Example Products |
|----------|-------------|------------------|
| **Coffee** | Premium coffee beans and blends | Ethiopian Single Origin, Colombian Reserve |
| **Tea** | Artisanal tea selections | Earl Grey, Green Tea |
| **Pastries** | Fresh-baked goods | Chocolate Croissant, Almond Biscotti |
| **Accessories** | Coffee brewing equipment | French Press, Coffee Grinder |
| **Gifts** | Gift sets and packages | Coffee Gift Box, Subscription |
| **Merchandise** | Branded items | Coffee Mugs, T-shirts |
| **Subscriptions** | Recurring coffee delivery | Monthly Coffee Club |

## 🔧 Customization

### Adding New Products
1. Edit `src/data/products.ts`
2. Add new product object with required fields
3. Include high-quality product images
4. Add to appropriate category

### Modifying Styles
1. Edit `tailwind.config.js` for theme customization
2. Modify `src/index.css` for global styles
3. Update component-specific styles in individual files

### Adding New Pages
1. Create new component in `src/pages/`
2. Add route in `src/App.tsx`
3. Update navigation in `src/components/Header.tsx`

## 🚀 Deployment

### Netlify (Recommended)
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Deploy automatically on push

### Vercel
1. Import your GitHub repository
2. Framework preset: Vite
3. Build command: `npm run build`
4. Output directory: `dist`

### Manual Deployment
1. Run `npm run build`
2. Upload `dist` folder to your hosting provider
3. Configure server for SPA routing

## 🤝 Contributing

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add amazing feature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/amazing-feature
   ```
5. **Open a Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Pexels** for high-quality product images
- **Lucide** for beautiful icons
- **Tailwind CSS** for the utility-first CSS framework
- **Framer Motion** for smooth animations
- **React Router** for client-side routing

## 📞 Support

If you have any questions or need support:

- **Email**: support@luxecafe.com
- **GitHub Issues**: [Create an issue](https://github.com/your-username/LuxeCafe---Luxury-Cofee-Shop/issues)
- **Documentation**: [View docs](https://your-docs-url.com)

---

**Made with ☕ and ❤️ for coffee lovers everywhere** 
