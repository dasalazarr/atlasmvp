# Atlas LLM Case Study Landing Page

A professional case study landing page showcasing the Atlas AI/LLM project—built as a portfolio piece for a Technical Project Manager (AI & LLM Services) role.

## 🚀 Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons:** SVG icons (inline)
- **Deployment:** Ready for Vercel/Netlify

## 📦 Getting Started

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### Build for Production

```bash
npm run build
```

### Start Production Server

```bash
npm run start
```

## 📝 Customizing the Content

All content is located in `app/page.tsx`. To customize:

1. **Personal Information:**
   - Update email link in the Contact section (line ~522)
   - Update LinkedIn URL in the Contact section (line ~529)
   - Update footer with your name (already uses "Diego Salazar", see `components/Footer.tsx`)

2. **Project Metrics:**
   - Modify the stat badges in the Hero section (lines ~17-20)
   - Update metrics in the Impact section (lines ~402-425)

3. **Content Sections:**
   - Each section is clearly marked with comments (e.g., `{/* Hero Section - Overview */}`)
   - Modify text, bullets, and timeline items as needed
   - All sections use the `<Section>` component wrapper for consistency

4. **Meta Information:**
   - Update SEO metadata in `app/layout.tsx` (lines ~9-12)

## 🎨 Design Features

- **Responsive:** Mobile-first design that works from 360px to desktop
- **Accessible:** Proper heading hierarchy, focus states, and semantic HTML
- **Modern:** Clean white background with blue accents and subtle shadows
- **Professional:** Scannable layout with clear sections and visual hierarchy
- **Interactive:** Smooth scrolling, hover effects, and mobile-friendly navigation

## 📁 Project Structure

```
atlas-case-study/
├── app/
│   ├── globals.css       # Tailwind v4 imports and custom styles
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main landing page (ALL content here)
├── components/
│   ├── Header.tsx         # Sticky navigation header
│   ├── Footer.tsx         # Simple footer
│   ├── Section.tsx        # Reusable section wrapper
│   ├── StatBadge.tsx      # Metric pill badges
│   └── TimelineItem.tsx   # Timeline component
└── public/
    └── (static assets)
```

## 🔧 Key Components

### Header
Sticky navigation with mobile hamburger menu. Smooth scrolling to page sections.

### Section
Wrapper component providing consistent spacing and background options:
- `background="white"` (default)
- `background="gray"` (slate-50 background)

### StatBadge
Pill-style badges for displaying key metrics with a blue accent theme.

### TimelineItem
Visual timeline component for project phases with connected dots and lines.

## 🚢 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Deploy (automatic configuration)

### Netlify

1. Push to GitHub
2. New site from Git in Netlify
3. Build command: `npm run build`
4. Publish directory: `.next`

## 📋 Built With

This landing page demonstrates:
- ✓ Clean, modern UI design
- ✓ Production-quality React/TypeScript code
- ✓ Responsive, accessible components
- ✓ Clear information architecture
- ✓ Professional presentation of technical projects

Perfect for showcasing AI/ML project experience to potential employers or clients.

## 📄 License

Personal portfolio project. Customize and use as needed for your own case studies.
