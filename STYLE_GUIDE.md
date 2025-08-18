# 🎨 Go Kart E-Commerce - Style Guide

This document defines the coding standards and consistency guidelines for the Go Kart e-commerce project.

## 📝 **Code Style Standards**

### **JavaScript Conventions**

#### **Function Declarations**
- Use `function functionName() {}` for named functions
- Use `const functionName = () => {}` for arrow functions assigned to variables
- Prefer named functions for better stack traces

#### **Variable Declarations**
- Use `const` by default
- Use `let` only when reassignment is needed
- Avoid `var` completely

#### **String Quotes**
- Use **single quotes** (`'`) consistently for strings
- Use **double quotes** (`"`) only for HTML attributes when necessary

#### **Naming Conventions**
- **Functions**: camelCase (`updateCartBadge`, `checkAuthAndUpdateUI`)
- **Variables**: camelCase (`productId`, `cartItems`)
- **Constants**: UPPER_SNAKE_CASE (`MAX_ITEMS`, `API_BASE_URL`)
- **Files**: PascalCase for components (`Home.js`, `ViewMore.js`)

### **CSS Conventions**

#### **Class Naming**
- Use **kebab-case** for class names (`btn-primary`, `cart-item`)
- Use **BEM methodology** for complex components when needed

#### **Button System**
```css
.btn              /* Base button styles */
.btn-primary      /* Primary actions (Add to Cart, Checkout) */
.btn-secondary    /* Secondary actions (Back, Cancel) */
.btn-danger       /* Destructive actions (Remove, Delete) */
.btn-small        /* Small buttons for compact spaces */
```

#### **Color System**
```css
/* Primary Colors */
--primary-red: #e60023
--primary-blue: #00c6fb
--primary-gold: #f5b301

/* Background Colors */
--bg-light: #F8F9FA
--bg-dark: #E9ECEF

/* Text Colors */
--text-primary: #333
--text-secondary: #495057
```

### **HTML Conventions**

#### **Structure**
- Use semantic HTML5 elements
- Maintain consistent indentation (2 spaces)
- Include proper meta tags and viewport settings

#### **Script Loading Order**
```html
<script src="utils.js"></script>      <!-- Common utilities first -->
<script src="auth.js"></script>       <!-- Authentication system -->
<script src="page-specific.js"></script> <!-- Page-specific logic -->
```

## 🔧 **Architecture Patterns**

### **File Organization**
```
E_com/
├── utils.js                    # Common utilities and functions
├── auth.js                     # Authentication system
├── Home.js                     # Main page functionality
├── cart.js                     # Shopping cart logic
├── checkout.js                 # Checkout process
├── profile.js                  # User profile management
├── orders.js                   # Order management
├── wishlist.js                 # Wishlist functionality
├── viewMore.js                 # Product details
└── order-confirmation.js       # Order confirmation
```

### **Common Functions**
- `checkAuthAndUpdateUI()` - Update authentication UI
- `updateCartBadge()` - Update cart badge display
- `toggleUserMenu()` - Toggle user dropdown menu

### **Data Management**
- Use `localStorage` for persistent data
- Implement consistent error handling
- Use fallback values (`|| []`, `|| {}`)

## 🎯 **Consistency Checklist**

### **Before Committing Code:**
- [ ] All strings use single quotes
- [ ] Button classes follow the standard system
- [ ] Function names follow naming conventions
- [ ] Common functions use utilities from `utils.js`
- [ ] Price formatting uses `price.convertToINR()` and `price.formatINR()`
- [ ] Cart operations use `cart.getCart()`, `cart.addToCart()`, etc.
- [ ] Authentication checks use `auth.getCurrentUser()`, `auth.isLoggedIn()`

### **Code Review Points:**
- [ ] Consistent quote usage
- [ ] Proper variable declaration (`const` vs `let`)
- [ ] Button class consistency
- [ ] Function naming consistency
- [ ] Error handling patterns
- [ ] Local storage usage patterns

## 🚀 **Best Practices**

### **Performance**
- Minimize DOM queries by caching elements
- Use event delegation for dynamic content
- Implement proper cleanup for event listeners

### **Maintainability**
- Keep functions small and focused
- Use descriptive variable and function names
- Comment complex logic
- Follow DRY (Don't Repeat Yourself) principle

### **Accessibility**
- Use semantic HTML elements
- Include proper ARIA labels
- Ensure keyboard navigation works
- Maintain proper color contrast

## 🔍 **Common Patterns**

### **Event Listener Setup**
```javascript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize page
    checkAuthAndUpdateUI();
    updateCartBadge();
    // ... other setup
});
```

### **Authentication Check**
```javascript
function checkAuthAndUpdateUI() {
    ui.updateAuthUI();
}
```

### **Cart Operations**
```javascript
// Add to cart
cart.addToCart(product);

// Get cart items
const items = cart.getCart();

// Update badge
cart.updateCartBadge();
```

### **Price Formatting**
```javascript
// Convert USD to INR
const inrPrice = price.convertToINR(usdPrice);

// Format with symbol
const formattedPrice = price.formatINR(inrPrice);
```

## 📚 **References**

- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Guidelines](https://cssguidelin.es/)
- [JavaScript Style Guide](https://github.com/airbnb/javascript)

---

**Remember**: Consistency is key to maintainable code. When in doubt, refer to this guide or ask for clarification.
