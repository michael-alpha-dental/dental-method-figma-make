# The Dental Method - Design Specifications

## Brand Identity

**Practice Name:** The Dental Method  
**Location:** Dallas, TX  
**Tagline:** "Timeless smiles. Thoughtfully delivered."  
**Phone Number:** (214) 555-0123

---

## Color Palette

### Primary Colors
| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Primary Gold | `#D4AF7A` | Headings accents, CTAs, borders, highlights, decorative elements |
| Gold Hover | `#E5C89A` | Button hover states, interactive elements |
| Dark Background | `#09090B` | Primary dark section backgrounds (zinc-950) |
| Light Background | `#FAFAFA` | Alternating light section backgrounds (zinc-50) |

### Text Colors
| Surface | Heading Color | Body Text Color |
|---------|---------------|-----------------|
| Dark Backgrounds | `#FFFFFF` (white) | `#E4E4E7` (zinc-200) |
| Light Backgrounds | `#18181B` (zinc-900) | `#52525B` (zinc-600) |

### Accent Colors
| Color Name | Hex Code | Usage |
|------------|----------|-------|
| Border Dark | `#27272A` (zinc-800) | Borders on dark backgrounds |
| Border Light | `#E4E4E7` (zinc-200) | Borders on light backgrounds |

---

## Typography

### Font Families
- **Headings (H1, H2, H3, H4):** Playfair Display (serif)
- **Body Text & Paragraphs:** Afacad (sans-serif)
- **Buttons & Labels:** Afacad (sans-serif)

### Important Typography Notes
⚠️ **Do NOT override default font sizes, weights, or line-heights** unless specifically requested. Custom typography is defined in `/styles/globals.css` and should be preserved.

### Typical Hierarchy
- **H1:** Used for main hero headlines (text-5xl md:text-7xl equivalent)
- **H2:** Section headings
- **H3:** Subsection headings, card titles
- **H4:** Small headings, labels
- **Body:** Default paragraph styling with generous line-height for readability

---

## Design Elements & Styling

### Decorative Elements
- **Diamond Dividers:** Used between sections for visual separation (decorative SVG elements)
- **Gold Accent Borders:** 2px solid borders in `#D4AF7A` on stats, testimonials, feature cards
- **Left Border Accents:** Vertical gold bars on stats and key information blocks
- **Gradient Overlays:** `from-black via-black/90 to-transparent` on hero images

### Spacing & Layout
- **Section Padding:** Generous vertical spacing (py-16 to py-20 typical)
- **Container Max Width:** 7xl (1280px) with responsive padding (px-6)
- **Card Spacing:** gap-8 to gap-12 between grid items
- **Luxury Feel:** Extra whitespace, refined margins, elegant proportions

### Interactive States
- **Buttons:** Smooth transitions (transition-colors, transition-transform)
- **Hover Effects:** Color shifts, subtle translations, scale adjustments
- **Animations:** Scroll-triggered fade-ins and slide-ups using Motion library

---

## Layout Architecture

### Section Strategy
- **Alternating Backgrounds:** Approximately 60% dark sections, 40% light sections
- **Visual Rhythm:** Dark → Light → Dark pattern for visual interest
- **Full-Width Sections:** Most sections span full viewport width with contained content

### Call-to-Action (CTA) Strategy
- **75% of sections** include at least one CTA
- **60% of sections** include BOTH:
  - Primary CTA: "Book Appointment" button (gold background)
  - Secondary CTA: Phone number button (gold border, transparent background)

### Button Styling
```
Primary Button:
- Background: #D4AF7A
- Text: #09090B (dark)
- Hover: #E5C89A background
- Uppercase tracking-wider
- Padding: px-10 py-5

Secondary Button (Phone):
- Border: 2px solid #D4AF7A
- Text: #D4AF7A
- Hover: #D4AF7A background, #09090B text
- Uppercase tracking-wider
- Padding: px-10 py-5
```

---

## Hero Section Specifications

### Background Image
- **Image Position:** `-35% bottom` (object-position)
- **Image Opacity:** 55%
- **Overlay Gradient:** `bg-gradient-to-r from-black via-black/90 to-transparent`
- **Background Color:** zinc-950 (#09090B)

### Layout
- **Min Height:** Full viewport (min-h-screen)
- **Padding Top:** pt-20 (accounts for fixed navigation)
- **Content Width:** max-w-3xl for text content
- **Alignment:** Left-aligned content with vertical centering

### Hero Content Elements
1. **Badge:** "Now Welcoming New Patients" (gold text, uppercase, tracked)
2. **H1 Headline:** Two-line format
   - Line 1: "General & Cosmetic" (white)
   - Line 2: "Dentistry in Dallas" (gold, italic)
3. **Subheadline:** Descriptive paragraph (zinc-200)
4. **CTA Buttons:** Both "Book Appointment" and phone number
5. **Stats Row:** 3-column grid with gold left borders
   - 15+ Years Experience
   - 10K+ Happy Patients
   - 98% Satisfaction

---

## Required Website Sections

### Homepage Sections (in order)
1. **Hero Section** - Full viewport with background image, CTAs, stats
2. **Introduction** - Practice overview and philosophy
3. **Meet the Doctor** - Dr. Stegall bio and credentials
4. **Services Grid** - Visual grid of all services offered
5. **Why Choose Us** - Key differentiators and benefits
6. **Emergency Dental Strip** - Urgent care information and CTA
7. **Photo Gallery** - Practice and team images
8. **Reviews/Testimonials** - Patient feedback with ratings
9. **Insurance Information** - Accepted plans and payment options
10. **Membership Plan Section** - In-house membership details
11. **Contact Form with Map** - Integrated contact form and location map
12. **Footer** - Contact info, hours, social links, legal links

### Additional Pages Required
- **Book Appointment Page** (includes membership plan section)
- **6 Individual Service Pages:**
  - General Dentistry
  - Cosmetic Dentistry
  - Dental Implants
  - Teeth Whitening
  - Emergency Dental Care
  - Preventive Care
- **Emergency Dental Landing Page**

---

## Technical Implementation

### Framework & Tools
- **CSS Framework:** Tailwind CSS v4.0
- **Animation Library:** Motion (import from `motion/react`)
  - Note: Previously called "Framer Motion"
  - Use for scroll-triggered animations, page transitions, interactive effects
- **Icons:** Lucide React (`lucide-react` package)
- **Responsive Design:** Mobile-first approach

### Tailwind Breakpoints
- `sm:` 640px
- `md:` 768px
- `lg:` 1024px
- `xl:` 1280px
- `2xl:` 1536px

### Navigation
- **Mega Menu Dropdown** with elegant transitions
- **Fixed Header** with backdrop blur
- **Mobile Responsive** hamburger menu

### Animation Guidelines
- **Scroll Animations:** Subtle fade-ins, slide-ups (30-50px translation)
- **Duration:** 0.6s to 0.8s typical
- **Easing:** "easeOut" for natural feel
- **Stagger Delays:** 0.1s to 0.3s between elements
- **Keep It Subtle:** Enhance, don't distract

### Performance Notes
- Optimize all images (WebP format preferred)
- Lazy load images below the fold
- Minimize animation complexity for smooth 60fps
- Use CSS transforms for animations (GPU accelerated)

---

## Accessibility Requirements

- **Color Contrast:** All text meets WCAG AA standards
- **Focus States:** Visible keyboard navigation indicators
- **Alt Text:** Descriptive alt text for all images
- **Semantic HTML:** Proper heading hierarchy, nav, section tags
- **ARIA Labels:** On interactive elements as needed
- **Mobile Touch Targets:** Minimum 44x44px for buttons

---

## Content Strategy

### Tone & Voice
- **Sophisticated** yet approachable
- **Professional** with warmth
- **Luxury-focused** without being pretentious
- **Patient-centered** language

### Photography Style
- **High-quality** professional images
- **Warm lighting** that feels inviting
- **Real team photos** (not generic stock)
- **Modern, clean** aesthetic

---

## Deliverables Checklist

- [ ] Fully responsive homepage with all 12 sections
- [ ] Book Appointment page with membership plan integration
- [ ] 6 unique service pages with consistent design
- [ ] Emergency dental landing page
- [ ] Working navigation with mega menu
- [ ] Contact form with validation
- [ ] Integrated Google Maps
- [ ] Scroll animations throughout
- [ ] Mobile-optimized experience
- [ ] Cross-browser testing (Chrome, Safari, Firefox, Edge)
- [ ] Page load optimization
- [ ] SEO meta tags and structure

---

## Support & Maintenance

### Browser Support
- Chrome (latest 2 versions)
- Safari (latest 2 versions)
- Firefox (latest 2 versions)
- Edge (latest 2 versions)
- Mobile Safari (iOS 14+)
- Chrome Mobile (Android 10+)

### Performance Targets
- **First Contentful Paint:** < 1.8s
- **Largest Contentful Paint:** < 2.5s
- **Cumulative Layout Shift:** < 0.1
- **Time to Interactive:** < 3.8s

---

## Contact for Questions

For any clarification on design specifications or functionality requirements, please reach out to discuss before implementing.

**Document Version:** 1.0  
**Last Updated:** December 8, 2024  
**Created For:** The Dental Method Website Development
