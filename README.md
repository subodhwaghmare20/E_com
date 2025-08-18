# 🛒 Go Kart - Modern E-Commerce Website

A beautiful, responsive, and feature-rich e-commerce website built with HTML, CSS, and JavaScript. Features modern UI design with glassmorphism effects, smooth animations, and a complete shopping experience.

## ✨ Features

### 🎨 **Modern UI/UX**

- **Glassmorphism Design**: Beautiful frosted glass effects throughout the interface
- **Animated Backgrounds**: Floating gradient shapes with smooth animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Card entrance animations, hover effects, and micro-interactions
- **Modern Typography**: Clean, readable fonts with proper hierarchy

### 🛍️ **Shopping Features**

- **Product Catalog**: Browse products with search and filtering
- **Product Details**: Detailed product pages with images and descriptions
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout Process**: Complete checkout with shipping and payment forms
- **Order Confirmation**: Beautiful order confirmation page with details

### 🎯 **Interactive Elements**

- **Real-time Cart Badge**: Animated cart counter that updates across all pages
- **Quantity Controls**: Increase/decrease item quantities in cart
- **Form Validation**: Client-side validation for checkout forms
- **Smooth Transitions**: Animated page transitions and loading states

## 📁 Project Structure

```
E_com/
├── Assets/                          # Images and static assets
│   ├── file_00000000f958622f8f643781e06f477c.png
│   ├── ChatGPT Image Jun 23, 2025, 12_35_48 PM.png
│   ├── ChatGPT Image Jun 23, 2025, 12_40_36 PM.png
│   └── images.png
├── utils.js                         # Shared utilities (auth, cart, ui, price, nav, form)
├── auth.js                          # Authentication system
├── Home.html                        # Main product catalog page
├── Home.css                         # Home page styling
├── Home.js                          # Home page functionality
├── ViewMore.html                    # Product details page
├── viewMore.css                     # Product details styling
├── viewMore.js                      # Product details functionality
├── cart.html                        # Shopping cart page
├── cart.css                         # Cart page styling
├── cart.js                          # Cart functionality
├── checkout.html                    # Checkout page
├── checkout.css                     # Checkout styling
├── checkout.js                      # Checkout functionality
├── order-confirmation.html          # Order confirmation page
├── order-confirmation.css           # Order confirmation styling
├── order-confirmation.js            # Order confirmation functionality
├── orders.html                      # Order history page
├── orders.css                       # Orders page styling
├── orders.js                        # Orders functionality
├── wishlist.html                    # Wishlist page
├── wishlist.css                     # Wishlist styling
├── wishlist.js                      # Wishlist functionality
├── profile.html                     # User profile page
├── profile.css                      # Profile page styling
├── profile.js                       # Profile management
├── admin-dashboard.html             # Admin dashboard (gated)
├── admin-dashboard.css              # Admin dashboard styles
├── admin-dashboard.js               # Admin dashboard logic
├── 404.html                         # Error page
├── STYLE_GUIDE.md                   # Coding standards
├── CONSISTENCY_IMPROVEMENTS.md      # Consistency summary
├── COLOR_SCHEME_UPDATE.md           # Color palette update
└── README.md                        # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional, for development)

### Installation

1. **Clone or Download** the project files
2. **Open** `Home.html` in your web browser
3. **Start Shopping!** 🛒

### Development Setup

For the best development experience:

1. Install a local web server (e.g., Live Server extension in VS Code)
2. Open the project folder in your code editor
3. Start the local server
4. Access the site at `http://localhost:5500`

Admin access:

- Sign up or log in with `admin@gokart.com`
- Use the Admin Panel link on the home page (visible to admin) or open `admin-dashboard.html`

## 🎨 Design System

### Colors

- **Primary**: `#4A90A4` (Soft Teal)
- **Secondary**: `#E8A87C` (Muted Coral)
- **Accent**: `#6C9BCF` (Soft Blue)
- **Background**: Gradient `#F8F9FA` → `#E9ECEF`
- **Text**: `#495057` (primary), `#6C757D` (secondary), `#ADB5BD` (muted)

### Typography

- **Font Family**: Montserrat (Primary), Poppins (Fallback)
- **Weights**: 400 (Regular), 600 (Semi-bold), 700 (Bold)

### Animations

- **Card Entrance**: Fade-in with upward movement
- **Hover Effects**: Scale and shadow transformations
- **Button Interactions**: Ripple effects and color transitions
- **Background Shapes**: Floating animations with different timings

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 900px - 1199px
- **Mobile**: Below 900px

## 🛠️ Features in Detail

### User Authentication & Accounts

- **User Registration**: Complete signup form with validation
- **User Login**: Secure login with remember me functionality
- **User Profile**: Comprehensive profile management system
- **Password Management**: Change password with validation
- **Address Management**: Save and manage multiple addresses
- **Preferences**: Customizable email and privacy settings
- **Session Management**: Persistent login sessions

### Product Catalog (Home.html)

- Fetches products from DummyJSON API
- Real-time search functionality
- Responsive grid layout
- Animated product cards
- User authentication integration
- Robust price formatting via shared utilities

### Product Details (ViewMore.html)

- Detailed product information
- Product images and descriptions
- Add to cart functionality
- Customer reviews section

### Shopping Cart (cart.html)

- Cart item management
- Quantity controls
- Total calculation with standardized INR conversion/formatting
- Remove items with animation
- Clear cart functionality

### Checkout (checkout.html)

- Shipping information form
- Payment details form
- Order summary
- Form validation
- Order placement (stores orders in localStorage)

### Order Confirmation (order-confirmation.html)

- Order details display
- Success animations
- Next steps information
- Navigation options

### User Account Features

- **My Orders**: View order history with filtering
- **Wishlist**: Save favorite products for later
- **Profile Management**: Edit personal information
- **Address Book**: Manage shipping addresses
- **Security Settings**: Change password and preferences

### Admin Dashboard (admin-dashboard.html)

- Access: gated to `admin@gokart.com` (sign up/login with this email)
- Dashboard stats: orders, customers, products, revenue
- Products: list, search, add, delete
- Orders: list and filter (status simulation)
- Customers: list, export CSV
- Inventory: stock levels, low/out-of-stock alerts, bulk CSV import, history log

## 🔧 Technical Implementation

### Local Storage

- **Cart Data**: Stores cart items with quantities
- **Order History**: Stores completed orders
- **Product Cache**: Caches API products for performance
- **Users/Session**: `users`, `currentUser`, `rememberMe`
- **Wishlist**: per-user wishlist entries
- **Admin**: `adminSettings`, `inventoryMovements`

### API Integration

- **DummyJSON**: Fetches product data
- **Product Images**: Uses placeholder images from API
- **Error Handling**: Graceful fallback to cached products

### JavaScript Features

- **ES6+ Syntax**: Modern JavaScript features
- **Event Handling**: Comprehensive event management
- **DOM Manipulation**: Dynamic content updates
- **Form Validation**: Client-side validation
- **Animation Control**: CSS animation triggers
- **Shared Utilities**: `utils.js` provides `auth`, `cart`, `ui`, `price`, `navigation`, `form`
- **Script Order**: `utils.js` → `auth.js` → page script (per style guide)
- **Cart Badge**: unified via `cart.updateCartBadge()` across pages

## 🎯 User Journey

1. **Browse Products** → Home page with product catalog
2. **View Details** → Click "View More" for product details
3. **Add to Cart** → Add products with quantity
4. **Manage Cart** → View, modify, or remove items
5. **Checkout** → Fill shipping and payment information
6. **Confirm Order** → Review and place order
7. **Order Confirmation** → View order details and next steps

Optional (Admin): 8. **Admin Panel** → Manage products, orders, customers, and inventory

## 🚀 Performance Features

- **Optimized Images**: Compressed product images
- **CSS Animations**: Hardware-accelerated animations
- **Lazy Loading**: Efficient resource loading
- **Responsive Images**: Optimized for different screen sizes

## 🔮 Future Enhancements

- [x] User authentication and accounts
- [x] Wishlist functionality
- [x] Admin dashboard (local, gated)
- [x] Inventory management (local, via admin)
- [ ] Product reviews and ratings
- [ ] Advanced filtering and sorting
- [ ] Payment gateway integration
- [ ] Order tracking system (beyond simulated statuses)
- [ ] Email notifications
- [ ] Multi-language support

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

Created with ❤️ for modern e-commerce experiences.

---

**Happy Shopping! 🛒✨**

---

### Changelog (recent updates)

- Standardized price conversion/formatting and cart badge updates via shared utilities
- Fixed home page price formatting bug
- Unified auth UI rendering through `ui.updateAuthUI()` across pages
- Enforced admin access gating and expanded inventory tools
- Switched asset paths to relative `Assets/...` for portability
