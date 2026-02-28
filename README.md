# Luxury Portal

A luxury e-commerce portal built with Django (backend) and React (frontend), featuring an elegant and refined design.

## 🎨 Design Features

### Design Concept: "Refined Luxury"
The design follows a philosophy of **accessible luxury** — elegant and sophisticated, yet never intimidating or ostentatious.

### Color Palette
- **Elegant Neutrals**: Black (#1a1a1a), Dark grey, White, Cream
- **Precious Accents**: Champagne gold (#c9a961), Golden beige
- **Subtle Contrasts**: Delicate shadows, fluid transitions

### Typography
- **Display Font**: Cormorant Garamond (serif) — for headings and distinctive elements
- **Body Font**: Montserrat (sans-serif) — for text and UI
- **Characteristics**: Generous spacing, variable weights, refined letterspacing

### Animations & Interactions
- **Philosophy**: Subtle, fluid, never excessive
- **Transitions**: Custom cubic-bezier curves for natural movement
- **Hover States**: Light transforms, gradual color changes
- **Loading**: Elegant spinners with multiple rings
- **Scroll**: Progressive reveal with stagger delay

### Layout & Spacing
- **White Space**: Generous use of negative space
- **Grid System**: Responsive with thoughtful breakpoints
- **Padding/Margin**: Consistent system (20px, 40px, 60px, 100px)
- **Container**: Max-width 1400px for a spacious feel

### Distinctive Elements
- ✨ **Sticky navbar** with blur backdrop
- ✨ **Product cards** with fluid hover and progressive reveal
- ✨ **Hero section** with animated gradient
- ✨ **Dark footer** with organised sections
- ✨ **Sidebar filters** with custom animations
- ✨ **Product gallery** with interactive thumbnails
- ✨ **Cart** with per-item animations

## Functional Features

### Backend (Django)
- REST API with Django REST Framework
- Product, category and brand management
- User authentication system
- Cart and order management
- Review system
- Wishlist for registered users
- Full admin panel

### Frontend (React)
- Modern, responsive interface
- Navigation with React Router
- State management with Context API
- Dynamic cart
- Authentication system
- Product search and filters

## Project Structure

```
luxury-portal/
├── backend/          # Django Backend
│   ├── luxury_portal/    # Main configuration
│   ├── products/         # Products app
│   ├── users/            # Users app
│   └── orders/           # Orders & cart app
└── frontend/         # React Frontend
    ├── public/
    └── src/
        ├── components/   # React components (Navbar, Footer, Loading, ProductCard)
        ├── pages/        # Pages (Home, Products, ProductDetail, Cart)
        ├── context/      # Context providers (Auth, Cart)
        ├── services/     # API services
        └── *.css         # Modular CSS per component/page
```

## Installation & Setup

### Backend

1. Navigate to the backend folder:
```bash
cd backend
```

2. Create a Python virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # Linux/Mac
# or
venv\Scripts\activate  # Windows
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

5. Create a superuser for the admin panel:
```bash
python manage.py createsuperuser
```

6. Populate the database with sample data:
```bash
python manage.py populate_db

# To reset and repopulate from scratch:
python manage.py populate_db --clear
```

7. Start the development server:
```bash
python manage.py runserver
```

The backend will be available at `http://localhost:8000`
Admin panel: `http://localhost:8000/admin`

### Frontend

1. Navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React application:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

## 🎯 Responsive Design

The design adapts seamlessly to all devices:

- **Desktop (>1200px)**: Full layout with sidebar, 4-column grid
- **Tablet (768px-1200px)**: 2–3 column grid, condensed navbar
- **Mobile (<768px)**: Vertical layout, mobile menu, touch-friendly

### Breakpoints
```css
1200px: Desktop large
1024px: Desktop standard
768px: Tablet
480px: Mobile large
320px: Mobile small
```

## 📦 CSS File Structure

- `App.css`: Base styles, navbar, product cards, global utilities
- `Home.css`: Hero section, categories grid, newsletter
- `Products.css`: Sidebar filters, product layout
- `ProductDetail.css`: Gallery, product info, reviews
- `Cart.css`: Cart layout, order summary
- `Footer.css`: Full footer with social links and sections
- `Loading.css`: Animated loading component
- `utilities.css`: Helper classes, animations, accessibility

## Main API Endpoints

### Products
- `GET /api/products/` - Product list
- `GET /api/products/{slug}/` - Product detail
- `GET /api/products/featured/` - Featured products
- `GET /api/products/new_arrivals/` - New arrivals
- `GET /api/products/categories/` - Category list
- `GET /api/products/brands/` - Brand list

### Users
- `POST /api/users/register/` - Registration
- `POST /api/users/login/` - Login
- `POST /api/users/logout/` - Logout
- `GET /api/users/current/` - Current user
- `GET /api/users/wishlist/` - Wishlist

### Orders
- `GET /api/orders/cart/current/` - Current cart
- `POST /api/orders/cart/add_item/` - Add to cart
- `POST /api/orders/cart/update_item/` - Update quantity
- `POST /api/orders/cart/remove_item/` - Remove from cart
- `GET /api/orders/orders/` - Order list
- `POST /api/orders/orders/` - Create order

## 🚀 Upcoming Improvements

1. **Login/Registration pages** with refined design
2. **Multi-step checkout flow**
3. **User profile page** with dashboard
4. **Full wishlist system**
5. **Advanced search** with dynamic filters
6. **Payment integration** (Stripe/PayPal)
7. **Review system** with photo upload
8. **Branded email templates**
9. **Performance optimisation** (lazy loading, code splitting)
10. **SEO** and meta tags

## 📱 Accessibility

- ✅ Visible focus states
- ✅ Keyboard navigation
- ✅ ARIA labels
- ✅ Screen reader support
- ✅ Reduced motion support
- ✅ Color contrast WCAG AA

## 🎭 Design Philosophy

> "True luxury doesn't shout, it whispers. Design should invite, not intimidate."

This portal embodies the understated elegance of contemporary luxury:
- Generous white space
- Fluid, natural transitions
- Refined yet readable typography
- Sophisticated colours, never garish
- Pleasant interactions, never excessive

## Technical Notes

- Database: SQLite for development (PostgreSQL recommended for production)
- Images: Uploaded via the admin panel
- CORS: Configured for the React frontend
- Responsive: Mobile-first approach
- Fonts: Google Fonts (Cormorant Garamond, Montserrat)

## License

This is a demonstration project.
