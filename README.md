# 🌿 Amaria Café - Professional Website

<div align="center">

**A luxury café website with authentic Arabic inspiration, specializing in pistachio-infused delicacies**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

[Live Demo](#) • [Documentation](#features) • [Report Bug](#support)

</div>

---

## 📋 Table of Contents

- [About](#-about)
- [Features](#-features)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Usage](#-usage)
- [Customization](#-customization)
- [Technologies](#-technologies)
- [Browser Support](#-browser-support)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)

---

## 🌟 About

**Amaria Café** is a beautifully crafted, fully responsive static website for a luxury Arabic pistachio-themed café. The website features a modern, elegant design with smooth animations, interactive elements, and a seamless user experience across all devices.

### Key Highlights

- ✨ **Luxury Design**: High-end restaurant aesthetic with elegant typography and sophisticated color palette
- 📱 **Fully Responsive**: Mobile-first design that works perfectly on all screen sizes
- 🎨 **Custom Branding**: Unique pistachio-themed color scheme and Arabic-inspired design elements
- ⚡ **Lightweight**: Pure HTML, CSS, and JavaScript with no external dependencies
- 🚀 **Fast Loading**: Optimized for performance and quick page loads

---

## ✨ Features

### Core Features

- ✅ **Multi-Page Navigation**: Five complete pages (Home, Menu, About, Reservations, Contact)
- ✅ **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop
- ✅ **Interactive Elements**: 
  - Mobile hamburger menu with smooth animations
  - Auto-rotating testimonials slider
  - Scroll-triggered fade-in animations
  - Hover effects on buttons and cards
- ✅ **Reservation System**: 
  - Full reservation form with date/time pickers
  - Local storage for saving reservations
  - Custom confirmation modals
  - Cancellation policy with 2-hour fee warning
- ✅ **Form Validation**: Client-side validation for all forms
- ✅ **Custom Modals**: Styled confirmation dialogs matching brand identity
- ✅ **SEO Optimized**: Semantic HTML structure with meta tags
- ✅ **Accessibility**: ARIA labels and keyboard navigation support

### Design Features

- 🎨 **Custom Color Palette**: Pistachio-inspired brand colors
- 📝 **Typography**: Elegant serif headings (Playfair Display) + clean sans-serif body (Inter)
- 🖼️ **Custom Icons**: SVG icons for coffee, pistachio, croissant, and more
- 🌊 **Smooth Animations**: Fade-in effects, hover transitions, and micro-interactions
- 🎯 **Modern Layout**: Clean spacing, rounded corners, and soft shadows

---

## 📁 Project Structure

```
Amaria-Cafe/
│
├── 📄 index.html              # Home page with hero, featured menu, gallery, testimonials
├── 📄 menu.html               # Restaurant-style menu page
├── 📄 about.html              # About page with heritage story and values
├── 📄 reservations.html       # Reservations page with booking form
├── 📄 contact.html            # Contact page with address, hours, and contact form
│
├── 📂 css/
│   └── style.css              # Complete stylesheet (1994 lines)
│
├── 📂 js/
│   └── main.js                # All JavaScript functionality
│
├── 📂 assets/
│   ├── amaria_logo.png        # Main logo image
│   └── fevicon.png            # Favicon
│
├── 📄 README.md               # This file
└── 📄 .gitignore              # Git ignore file
```

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- A code editor (VS Code, Sublime Text, etc.) - optional
- A local web server (optional, for development)

### Installation

1. **Clone or download** this repository
   ```bash
   git clone https://github.com/yourusername/Amaria-Cafe.git
   cd Amaria-Cafe
   ```

2. **Open the website**
   - Simply open `index.html` in your web browser, OR
   - Use a local development server (recommended):

   **Python:**
   ```bash
   python -m http.server 8000
   ```
   Then visit: `http://localhost:8000`

   **Node.js:**
   ```bash
   npx serve
   ```

   **VS Code:**
   - Install "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

---

## 💻 Usage

### Navigation

- **Home**: Main landing page with hero section, featured items, and gallery
- **Menu**: Browse drinks and pastries with descriptions and pricing
- **About**: Learn about the café's heritage and values
- **Reservations**: Book a table using the reservation form
- **Contact**: Find contact information and send a message

### Making a Reservation

1. Click "Book a Table" button (in navbar or hero section)
2. Fill out the reservation form:
   - Name, Phone, Email
   - Number of guests
   - Date (past dates are disabled)
   - Time (12-hour format with AM/PM)
3. Submit the form
4. View your reservations on the Reservations page
5. Cancel reservations (with 2-hour cancellation policy)

### Mobile Menu

- Click the hamburger icon (☰) in the top-right corner
- Menu slides down with smooth animation
- Click again to close

---

## 🎨 Customization

### Brand Colors

Edit CSS variables in `css/style.css`:

```css
:root {
  --pistachio-soft: #D9F1D4;
  --deep-green: #295F4E;
  --warm-beige: #F3E3C8;
  --accent-gold: #D4B26A;
  --text-dark: #1A1A1A;
}
```

### Typography

Fonts are loaded from Google Fonts. To change:

1. Update the font link in `<head>` of HTML files
2. Update font-family in `css/style.css`:
   ```css
   h1, h2, h3 { font-family: 'Your Font', serif; }
   body { font-family: 'Your Font', sans-serif; }
   ```

### Content Updates

- **Text Content**: Edit HTML files directly
- **Menu Items**: Update `menu.html` with your items and prices
- **Contact Info**: Update footer and `contact.html` with your details
- **Social Media**: Update links in footer section

### Images

- **Logo**: Replace `assets/amaria_logo.png` (recommended size: 500x200px)
- **Favicon**: Replace `assets/fevicon.png` (recommended size: 32x32px or 64x64px)
- **Gallery Images**: Replace placeholder divs in `index.html` with `<img>` tags

### Reservation Settings

Edit `js/main.js` to customize:

- Cancellation policy hours (currently 2 hours)
- Date/time restrictions
- Form validation rules

---

## 🛠️ Technologies

- **HTML5**: Semantic markup
- **CSS3**: 
  - Custom properties (CSS variables)
  - Flexbox & Grid layouts
  - Media queries for responsiveness
  - Animations and transitions
- **JavaScript (ES6+)**:
  - DOM manipulation
  - Local Storage API
  - Event handling
  - Date/time manipulation

### No Dependencies

This project uses **zero external dependencies** - no frameworks, libraries, or build tools required. Pure vanilla web technologies for maximum performance and simplicity.

---

## 🌐 Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Latest |
| Firefox | Latest |
| Safari | Latest |
| Edge | Latest |
| Opera | Latest |

**Note**: Modern browsers with ES6+ support required.

---

## 📦 Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to **Settings** → **Pages**
3. Select **main branch** (or your default branch) as source
4. Your site will be live at:
   ```
   https://yourusername.github.io/Amaria-Cafe/
   ```

### Other Hosting Options

- **Netlify**: Drag and drop the folder or connect via Git
- **Vercel**: Import repository and deploy
- **Cloudflare Pages**: Connect repository and deploy
- **Traditional Web Hosting**: Upload files via FTP

---

## 🤝 Contributing

Contributions are welcome! If you'd like to contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Development Guidelines

- Follow existing code style
- Test on multiple browsers
- Ensure mobile responsiveness
- Keep code clean and commented
- Update README if needed

---

## 📄 License

This project is created for **Amaria Café**. All rights reserved.

---

## 💬 Support

For questions, issues, or suggestions:

- 📧 **Email**: [Your Email]
- 🐛 **Issues**: [GitHub Issues](https://github.com/yourusername/Amaria-Cafe/issues)
- 📱 **Website**: [Your Website URL]

---

## 🙏 Acknowledgments

- **Fonts**: [Google Fonts](https://fonts.google.com/) - Playfair Display & Inter
- **Design Inspiration**: Arabic café culture and luxury restaurant aesthetics
- **Icons**: Custom SVG icons designed for the project

---

<div align="center">

**Built with ❤️ for Amaria Café**

*A luxury café experience, beautifully crafted in code*

[⬆ Back to Top](#-amaria-café---professional-website)

</div>
