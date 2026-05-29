# 🍽️ Lumière - Luxury Restaurant Website

A modern, elegant, and fully responsive luxury restaurant website built with **HTML5**, **CSS3**, and **Vanilla JavaScript**. Features a dark theme with sophisticated gold accents, smooth animations, and interactive elements.

---

## ✨ Features

### 🎨 **Design & UI**
- **Dark Theme** with gold accents (#d4af37)
- **Modern Typography** using serif and sans-serif fonts
- **Smooth Animations** and transitions throughout
- **Glass Morphism** effects and gradient backgrounds
- **Fully Responsive** on all devices (desktop, tablet, mobile)

### 🧭 **Navigation**
- Sticky navigation bar with smooth scrolling
- Mobile hamburger menu with smooth animation
- Active link highlighting
- Keyboard navigation support

### 🏠 **Home Page**
- Animated hero section with parallax effect
- Feature cards showcasing restaurant highlights
- Image gallery with hover zoom effects
- Customer testimonials section
- Call-to-action buttons

### 🍴 **Menu Page**
- Interactive menu filtering system
- Category-based filter buttons (All, Appetizers, Entrees, Desserts, Beverages)
- Menu cards with images, descriptions, and prices
- Smooth filter animations
- Responsive grid layout

### 📖 **About Page**
- Restaurant story and history
- Team achievements and awards
- Chef spotlight with bio
- Core values section
- Philosophy and sourcing information

### 📞 **Contact & Reservation Page**
- Complete contact information
- Operating hours
- Integrated reservation form with validation
- Multiple form fields (date, time, guests, occasion, special requests)
- Real-time field validation
- Success message feedback
- Additional information section (dress code, parking, etc.)

### 🔒 **Form Validation**
- Real-time validation on blur
- Required field checking
- Email format validation
- Phone number validation
- Date/time validation
- Visual error messages
- Terms and conditions checkbox

### 📱 **Responsive Design**
- Mobile-first approach
- Breakpoints for tablets (768px) and phones (480px)
- Hamburger menu for mobile
- Optimized touch interactions
- Flexible grid and flexbox layouts

---

## 📁 Folder Structure

```
restaurant/
├── index.html              # Home page
├── menu.html               # Menu page
├── about.html              # About page
├── contact.html            # Contact & reservations page
├── css/
│   └── style.css           # All styling (1000+ lines)
├── js/
│   └── script.js           # All functionality (500+ lines)
└── images/                 # Image directory (for local images)
```

---

## 🚀 Quick Start Guide

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A text editor (VS Code, Sublime Text, etc.)
- A local server (optional but recommended)

### Installation Steps

1. **Extract/Download the project**
   ```bash
   # If you have the files downloaded, navigate to the directory
   cd restaurant
   ```

2. **Start a local server** (Recommended)
   
   **Using Python 3:**
   ```bash
   python -m http.server 8000
   ```
   
   **Using Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```
   
   **Using Node.js (http-server):**
   ```bash
   # Install globally (once)
   npm install -g http-server
   
   # Start server
   http-server
   ```
   
   **Using VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click on index.html and select "Open with Live Server"

3. **Open in browser**
   - Navigate to `http://localhost:8000` (or the port shown in your server)
   - If running locally without a server: open `index.html` directly

---

## 📖 File Documentation

### HTML Files
Each HTML file contains:
- Semantic HTML5 structure
- Proper meta tags and viewport settings
- Accessibility attributes
- Clean, well-commented code
- No external dependencies

### CSS File (css/style.css)
**Size:** ~1200 lines
**Features:**
- CSS Custom Properties (variables) for easy customization
- Flexbox and CSS Grid layouts
- Responsive design with media queries
- Keyframe animations
- Gradient backgrounds
- Box shadows and transitions
- Mobile-first approach

**Key Color Scheme:**
```css
--primary-color: #1a1a1a       /* Deep dark */
--accent-color: #d4af37        /* Gold */
--text-primary: #ffffff        /* White text */
--text-secondary: #b0b0b0      /* Gray text */
```

### JavaScript File (js/script.js)
**Size:** ~500 lines
**Features:**
- Mobile hamburger menu toggle
- Navigation active state management
- Menu filtering with smooth animations
- Form validation (client-side)
- Form submission handling
- Scroll animations (Intersection Observer)
- Smooth scroll behavior
- Parallax effects
- Keyboard navigation
- Accessibility improvements
- Lazy image loading support

---

## 🎨 Customization Guide

### Change Colors
Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #1a1a1a;      /* Change background */
    --accent-color: #d4af37;       /* Change gold accent */
    --text-primary: #ffffff;       /* Change text color */
}
```

### Change Fonts
```css
:root {
    --font-serif: 'Georgia', 'Garamond', serif;
    --font-sans: 'Segoe UI', 'Helvetica Neue', sans-serif;
}
```

### Add Images
1. Place images in the `images/` folder
2. Update image paths in HTML files:
   ```html
   <img src="images/your-image.jpg" alt="Description">
   ```

### Modify Menu Items
Edit the menu cards in `menu.html`:
```html
<div class="menu-card" data-category="appetizers">
    <div class="menu-card-image">
        <img src="image-url" alt="Dish Name">
    </div>
    <div class="menu-card-content">
        <h3>Your Dish Name</h3>
        <p class="menu-description">Your description</p>
        <p class="menu-price">$XX</p>
    </div>
</div>
```

### Update Restaurant Info
Edit contact details in all HTML files:
- Phone number: Search for "(555) 123-4567"
- Email: Search for "info@lumiere.com"
- Address: Edit the contact section in `contact.html`
- Hours: Update in footer sections

---

## 🔧 JavaScript Functions Reference

### Navigation
```javascript
setActiveNavLink()              // Updates active nav link
```

### Menu Filtering
- Filter buttons trigger smooth animations
- Auto-hides/shows menu cards
- Classes: `.fade-in`, `.fade-out`

### Form Validation
```javascript
validateField(fieldName)        // Validates single field
validateForm()                  // Validates all fields
```

### Animations
- Intersection Observer for scroll animations
- CSS keyframe animations
- Parallax scrolling
- Smooth transitions

---

## 🌐 Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| IE 11   | ⚠️ Partial* |

*IE 11 requires polyfills for IntersectionObserver

---

## 📱 Responsive Breakpoints

```css
Desktop:  1200px and above
Tablet:   768px - 1199px
Mobile:   480px - 767px
Small:    Below 480px
```

---

## ⚡ Performance Optimizations

- ✅ No external frameworks or libraries
- ✅ Lazy loading support for images
- ✅ Optimized CSS (minimal file size)
- ✅ Minifiable JavaScript
- ✅ Smooth 60fps animations
- ✅ Efficient DOM queries
- ✅ Debounce/throttle functions included

---

## 🔐 Security Notes

**Current Implementation:**
- Client-side form validation only
- No server-side processing
- No data storage

**For Production:**
1. Implement server-side form validation
2. Add HTTPS encryption
3. Validate all user inputs on the server
4. Store reservation data securely
5. Implement CSRF tokens
6. Add rate limiting

---

## 📋 Form Fields

### Reservation Form
- **Name** - Text input (required, min 2 chars)
- **Email** - Email input (required, valid format)
- **Phone** - Tel input (required, valid format)
- **Date** - Date picker (required, future date only)
- **Time** - Time picker (required, valid format)
- **Guests** - Select dropdown (required, 1-8+)
- **Occasion** - Select dropdown (optional)
- **Special Requests** - Textarea (optional)
- **Terms Checkbox** - Required before submission

---

## 🎯 Future Enhancement Ideas

- ✨ Online ordering system
- 🎥 Video background for hero section
- 📸 Lightbox gallery with full images
- 💬 Live chat support
- ⭐ User reviews and ratings
- 🗺️ Interactive location map
- 📧 Newsletter signup
- 🛒 Restaurant merchandise shop
- 📱 Mobile app companion
- 🔔 Push notifications for specials

---

## 📞 Support & Customization

### Common Tasks

**Add a new menu category:**
1. Add new option in filter buttons
2. Add `data-category="new-category"` to menu cards
3. No JavaScript changes needed!

**Change animation speed:**
Edit in `css/style.css`:
```css
--transition: all 0.3s cubic-bezier(...);  /* Default: 0.3s */
```

**Disable animations:**
Add to body in CSS:
```css
body {
    animation: none !important;
    transition: none !important;
}
```

---

## 📄 License

This template is provided as-is for your use. Feel free to customize and deploy.

---

## 🎉 Enjoy!

Your luxury restaurant website is ready to impress. Customize it with your restaurant's branding, menu items, and contact information.

For questions or issues, check the code comments throughout the HTML, CSS, and JavaScript files.

**Happy coding! 🍽️✨**

---

## 📌 Checklist Before Launch

- [ ] Update restaurant name (replace "Lumière")
- [ ] Update contact information
- [ ] Add your restaurant's actual images
- [ ] Update menu items and prices
- [ ] Add real hours of operation
- [ ] Set up form submission backend
- [ ] Test on all devices
- [ ] Test all forms and validation
- [ ] Check links work correctly
- [ ] Optimize images
- [ ] Set up SSL certificate (HTTPS)
- [ ] Deploy to web server
- [ ] Test in production environment
