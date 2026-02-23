# The Dental Method - Resource Reference Guide

## Brand Colors

### Primary Gold
- **Main Gold**: `#D4AF7A`
- **Hover/Light Gold**: `#E5C89A`
- **Gold with opacity variations**: 
  - 5% opacity: `#D4AF7A/5` or `bg-[#D4AF7A]/5`
  - 10% opacity: `#D4AF7A/10` or `bg-[#D4AF7A]/10`
  - 20% opacity: `#D4AF7A/20` or `bg-[#D4AF7A]/20`
  - 30% opacity: `#D4AF7A/30` or `bg-[#D4AF7A]/30`
  - 40% opacity: `#D4AF7A/40` or `bg-[#D4AF7A]/40`

### Neutral Colors
- **Dark Background**: `bg-zinc-950` (almost black)
- **Dark Gray**: `bg-zinc-900`
- **Medium Gray**: `bg-zinc-800`
- **Light Background**: `bg-zinc-50`
- **White**: `bg-white`

## Typography

### Fonts
- **Serif Font (Headings H1-H4)**: Playfair Display
  - Weights: 400, 500, 600, 700
  - Font family variable: `var(--font-serif)`
  
- **Sans-Serif Font (Body Text)**: Afacad
  - Weights: 400, 500, 600
  - Font family variable: `var(--font-sans)`

### Font Import URL
```
https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Afacad:wght@400;500;600&display=swap
```

## Images

### Hero Image
- **File**: Full-width team photo
- **Import Path**: `figma:asset/082b7d2959c81a1ab823af40fd9e1e3e91b08a91.png`
- **Positioning**: `-35% bottom`
- **Opacity**: `55%` (0.55)
- **Usage**: Background image in Hero section with gradient overlay

### Using Images in Components
For raster images (PNG, JPG):
```tsx
import heroImage from "figma:asset/082b7d2959c81a1ab823af40fd9e1e3e91b08a91.png";

<img src={heroImage} alt="Description" />
```

For new images not from Figma:
```tsx
import { ImageWithFallback } from './components/figma/ImageWithFallback';

<ImageWithFallback src="image-url" alt="Description" />
```

## Icons

### Icon Library
- **Package**: `lucide-react`
- **Installation**: Already included in project

### Commonly Used Icons
```tsx
import { 
  ArrowRight,      // CTA buttons
  Calendar,        // Date inputs
  Clock,           // Time/hours
  User,            // User inputs
  Mail,            // Email
  Phone,           // Phone/contact
  MessageSquare,   // Comments/messages
  ChevronDown,     // Dropdowns
  Menu,            // Mobile menu
  X,               // Close buttons
  MapPin,          // Location
  Star,            // Ratings/reviews
  Check,           // Checkmarks
  Shield,          // Insurance/protection
  Award,           // Achievements
  Heart,           // Favorites
  Search           // Search functionality
} from "lucide-react";
```

### Icon Usage Examples
```tsx
// Standard icon
<Phone className="text-[#D4AF7A]" size={20} />

// Icon with hover effect
<Mail className="text-zinc-400 hover:text-[#D4AF7A] transition-colors" size={24} />

// Icon in button
<button className="flex items-center gap-2">
  Book Now
  <ArrowRight size={18} />
</button>
```

## SVG Elements

### Custom SVG Icons
Location pin used in contact sections:
```tsx
<svg className="text-[#D4AF7A]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
  <circle cx="12" cy="10" r="3"/>
</svg>
```

### Decorative SVG Circles
Used in background decorations:
```tsx
<svg className="absolute top-20 left-1/4 w-96 h-96 opacity-20 pointer-events-none" viewBox="0 0 400 400">
  <circle cx="200" cy="200" r="180" fill="none" stroke="#D4AF7A" strokeWidth="1" />
</svg>
```

## Animation Library

### Motion (Framer Motion)
- **Package**: `motion/react`
- **Import**: `import { motion } from "motion/react";`

### Common Animation Patterns

**Fade In from Bottom:**
```tsx
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  Content
</motion.div>
```

**Fade In with Delay:**
```tsx
<motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.8, delay: 0.5 }}
>
  Content
</motion.div>
```

**Slide In from Left:**
```tsx
<motion.div
  initial={{ opacity: 0, x: -30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6, delay: 0.2 }}
>
  Content
</motion.div>
```

**Slide In from Right:**
```tsx
<motion.div
  initial={{ opacity: 0, x: 30 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.6, delay: 0.4 }}
>
  Content
</motion.div>
```

**Scale Animation:**
```tsx
<motion.div
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.5, delay: 0.2 }}
>
  Content
</motion.div>
```

## CSS Custom Properties

### Available in globals.css
```css
--dental-gold: #D4AF7A;
--dental-gold-dark: #D4AF7A;
--dental-gold-light: #E5C89A;
--font-serif: 'Playfair Display', serif;
--font-sans: 'Afacad', system-ui, -apple-system, sans-serif;
```

### Usage in Components
```tsx
// Using custom properties
<div style={{ color: 'var(--dental-gold)' }}>Text</div>

// Or use Tailwind classes
<div className="text-[#D4AF7A]">Text</div>
```

## Common UI Patterns

### CTA Buttons

**Primary Gold Button:**
```tsx
<button className="px-10 py-5 bg-[#D4AF7A] text-zinc-950 hover:bg-[#E5C89A] transition-colors flex items-center justify-center gap-2 group uppercase tracking-wider">
  Book Appointment
  <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
</button>
```

**Outlined Gold Button:**
```tsx
<a
  href="tel:2145550123"
  className="px-10 py-5 border-2 border-[#D4AF7A] text-[#D4AF7A] hover:bg-[#D4AF7A] hover:text-zinc-950 transition-colors flex items-center justify-center uppercase tracking-wider"
>
  (214) 555-0123
</a>
```

### Decorative Elements

**Diamond Divider:**
```tsx
<div className="flex items-center justify-center gap-4">
  <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
  <div className="w-3 h-3 bg-[#D4AF7A] rotate-45"></div>
  <div className="w-16 h-px bg-[#D4AF7A]/30"></div>
</div>
```

**Corner Brackets (Decorative):**
```tsx
<div className="relative">
  <div className="absolute top-0 left-0 w-8 h-8 border-l border-t border-[#D4AF7A]/40"></div>
  <div className="absolute top-0 right-0 w-8 h-8 border-r border-t border-[#D4AF7A]/40"></div>
  <div className="absolute bottom-0 left-0 w-8 h-8 border-l border-b border-[#D4AF7A]/40"></div>
  <div className="absolute bottom-0 right-0 w-8 h-8 border-r border-b border-[#D4AF7A]/40"></div>
  
  {/* Content */}
</div>
```

**Border Accent (Left Side):**
```tsx
<div className="border-l-2 border-[#D4AF7A] pl-6">
  <div className="text-white text-3xl mb-2">15+</div>
  <div className="text-zinc-400 text-sm uppercase tracking-wider">Years Experience</div>
</div>
```

### Form Elements

**Input with Icon:**
```tsx
<div className="relative">
  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-[#D4AF7A]" size={20} />
  <input
    type="text"
    className="w-full bg-white border-2 border-zinc-300 text-zinc-950 pl-12 pr-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors"
    placeholder="John Doe"
  />
</div>
```

**Select Dropdown with Icon:**
```tsx
<div className="relative">
  <select className="w-full bg-white border-2 border-zinc-300 text-zinc-950 px-4 py-4 focus:outline-none focus:border-[#D4AF7A] transition-colors appearance-none cursor-pointer">
    <option value="">Select option...</option>
    <option value="option1">Option 1</option>
  </select>
  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF7A] pointer-events-none" size={20} />
</div>
```

**Radio Button (Custom Styled):**
```tsx
<label className="relative cursor-pointer">
  <input
    type="radio"
    name="option"
    value="value"
    className="peer sr-only"
  />
  <div className="border-2 border-zinc-300 bg-zinc-50 p-4 text-center peer-checked:border-[#D4AF7A] peer-checked:bg-[#D4AF7A]/10 transition-all">
    <span className="text-zinc-700 peer-checked:text-[#D4AF7A] font-medium">Option Label</span>
  </div>
</label>
```

## Contact Information

### Phone
- **Number**: (214) 555-0123
- **Link Format**: `tel:2145550123`

### Email
- **Address**: info@thedentalmethod.com
- **Link Format**: `mailto:info@thedentalmethod.com`

### Address
```
123 Main Street
Dallas, TX 75201
```

### Office Hours
- **Monday - Friday**: 8:00 AM - 6:00 PM
- **Saturday**: 9:00 AM - 3:00 PM
- **Sunday**: Closed

## Responsive Breakpoints

### Tailwind Default Breakpoints
- **sm**: 640px (mobile landscape)
- **md**: 768px (tablet)
- **lg**: 1024px (desktop)
- **xl**: 1280px (large desktop)
- **2xl**: 1536px (extra large)

### Usage Examples
```tsx
// Mobile first approach
<div className="text-sm md:text-base lg:text-lg">
  Responsive text
</div>

// Grid layouts
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  Cards
</div>

// Flexbox direction
<div className="flex flex-col sm:flex-row gap-4">
  Buttons
</div>
```

## Common Class Combinations

### Section Spacing
```tsx
// Dark section
<section className="py-20 bg-zinc-950 relative overflow-hidden">

// Light section
<section className="py-20 bg-zinc-50 relative overflow-hidden">

// Container
<div className="max-w-7xl mx-auto px-6">
```

### Text Styles
```tsx
// Main heading
<h1 className="text-white text-5xl md:text-7xl leading-tight mb-8">

// Section subheading
<span className="text-[#D4AF7A] uppercase tracking-widest text-sm">

// Body text
<p className="text-zinc-400 text-lg leading-relaxed">

// Dark text on light background
<p className="text-zinc-700 leading-relaxed">
```

## Package Dependencies

### Core Dependencies
```json
{
  "react": "^18",
  "lucide-react": "latest",
  "motion/react": "latest",
  "tailwindcss": "^4.0"
}
```

### Import Patterns
```tsx
// React hooks
import { useState, useEffect } from "react";

// Motion animations
import { motion } from "motion/react";

// Icons
import { IconName } from "lucide-react";

// Components
import { ComponentName } from "./components/ComponentName";

// Images (Figma assets)
import imageName from "figma:asset/[hash].png";
```

## File Structure

```
/
├── App.tsx                          # Main entry point with routing
├── styles/
│   └── globals.css                  # Global styles and CSS variables
├── components/
│   ├── Hero.tsx                     # Hero section
│   ├── Navigation.tsx               # Main navigation with mega menu
│   ├── AboutPage.tsx                # Full About page
│   ├── BookAppointment.tsx          # Appointment booking page
│   ├── MembershipPlans.tsx          # Membership plans section
│   ├── Services.tsx                 # Services grid
│   ├── MeetTheDoctor.tsx            # Doctor bio section
│   ├── Reviews.tsx                  # Patient reviews
│   ├── Contact.tsx                  # Contact form and map
│   ├── Footer.tsx                   # Site footer
│   └── [Other components]
└── data/
    └── services.ts                  # Service data configuration
```

## Slogan & Tagline

**Main Slogan**: "Timeless smiles. Thoughtfully delivered."

**Usage**: Typically displayed in the footer or introduction sections

## Notes for Developers

1. **Color Consistency**: Always use `#D4AF7A` for the primary gold color. The old `amber-500` has been completely replaced.

2. **Animation Performance**: Use Motion animations sparingly and with appropriate delays to create a staggered effect.

3. **Image Optimization**: All images from Figma use the `figma:asset` scheme. Never use relative paths for these.

4. **Font Loading**: Fonts are loaded via Google Fonts CDN in the globals.css file.

5. **Accessibility**: Ensure all interactive elements have proper focus states using `focus:outline-none focus:border-[#D4AF7A]` patterns.

6. **Mobile-First**: All layouts should be designed mobile-first, then enhanced for larger screens.

7. **Hero Image Settings**: The hero background image is positioned at `-35% bottom` with 55% opacity and includes a gradient overlay for text readability.