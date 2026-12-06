# Lasitha Athulathmudali - Portfolio Website Architecture

## Overview
A modern, responsive, and visually stunning portfolio website for Lasitha Athulathmudali, a Software Engineering undergraduate. The website will showcase projects, skills, experience, and include a blog section with dark mode support.

---

## Tech Stack

### Frontend Framework
- **Next.js 14+** (App Router) - For server-side rendering, SEO optimization, and fast performance
- **TypeScript** - For type safety and better developer experience
- **React 18+** - For building interactive UI components

### Styling
- **Tailwind CSS** - For utility-first, responsive styling
- **Framer Motion** - For smooth animations and transitions
- **CSS Variables** - For theme switching (dark/light mode)

### Content Management
- **MDX** - For blog posts with JSX support
- **Contentlayer** or local MDX processing - For blog content management

### Form Handling
- **React Hook Form** - For form validation and handling
- **Zod** - For schema validation

### Icons and Assets
- **Lucide React** or **Heroicons** - For beautiful SVG icons
- **Next/Image** - For optimized image loading

### Deployment
- **Vercel** - Recommended for Next.js deployment (free tier available)

---

## Design System

### Color Palette

#### Light Mode
```
Primary:        #6366f1 (Indigo 500)
Primary Dark:   #4f46e5 (Indigo 600)
Secondary:      #8b5cf6 (Violet 500)
Accent:         #06b6d4 (Cyan 500)
Background:     #ffffff
Surface:        #f8fafc (Slate 50)
Text Primary:   #0f172a (Slate 900)
Text Secondary: #475569 (Slate 600)
Border:         #e2e8f0 (Slate 200)
```

#### Dark Mode
```
Primary:        #818cf8 (Indigo 400)
Primary Dark:   #6366f1 (Indigo 500)
Secondary:      #a78bfa (Violet 400)
Accent:         #22d3ee (Cyan 400)
Background:     #0f172a (Slate 900)
Surface:        #1e293b (Slate 800)
Text Primary:   #f8fafc (Slate 50)
Text Secondary: #94a3b8 (Slate 400)
Border:         #334155 (Slate 700)
```

### Typography
- **Headings**: Inter (Bold/Semibold)
- **Body**: Inter (Regular/Medium)
- **Code**: JetBrains Mono or Fira Code

### Spacing Scale
```
xs:  0.25rem (4px)
sm:  0.5rem  (8px)
md:  1rem    (16px)
lg:  1.5rem  (24px)
xl:  2rem    (32px)
2xl: 3rem    (48px)
3xl: 4rem    (64px)
```

### Border Radius
```
sm:   0.25rem (4px)
md:   0.5rem  (8px)
lg:   0.75rem (12px)
xl:   1rem    (16px)
2xl:  1.5rem  (24px)
full: 9999px
```

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx              # Root layout with theme provider
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles and CSS variables
│   ├── blog/
│   │   ├── page.tsx            # Blog listing page
│   │   └── [slug]/
│   │       └── page.tsx        # Individual blog post
│   ├── projects/
│   │   └── page.tsx            # Projects listing page
│   └── contact/
│       └── page.tsx            # Contact page
├── components/
│   ├── ui/                     # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Badge.tsx
│   │   ├── Tooltip.tsx
│   │   └── Modal.tsx
│   ├── layout/                 # Layout components
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   ├── Navigation.tsx
│   │   └── MobileMenu.tsx
│   ├── sections/               # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Blog.tsx
│   │   └── Contact.tsx
│   └── shared/                 # Shared components
│       ├── ThemeToggle.tsx
│       ├── SocialLinks.tsx
│       ├── AnimatedSection.tsx
│       └── SkillBadge.tsx
├── content/
│   └── blog/                   # MDX blog posts
│       └── *.mdx
├── data/
│   ├── projects.ts             # Projects data
│   ├── skills.ts               # Skills data
│   ├── experience.ts           # Experience data
│   └── personal.ts             # Personal info data
├── hooks/
│   ├── useTheme.ts             # Theme hook
│   ├── useScrollSpy.ts         # Scroll spy for navigation
│   └── useMediaQuery.ts        # Media query hook
├── lib/
│   ├── mdx.ts                  # MDX utilities
│   └── utils.ts                # Utility functions
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   ├── projects/
│   │   └── blog/
│   └── favicon.ico
├── styles/
│   └── animations.css          # Custom animations
├── types/
│   └── index.ts                # TypeScript types
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Page Sections

### 1. Hero Section
- Full-screen hero with animated gradient background
- Name and title with typing animation
- Short tagline: "Building efficient, user-friendly software solutions"
- Call-to-action buttons (View Projects, Contact Me)
- Social links (GitHub, LinkedIn, Email)
- Animated particles or geometric shapes

### 2. About Section
- Profile photo with decorative elements
- Bio text from CV
- Key highlights (Dean's List, etc.)
- Download CV button

### 3. Skills Section
- Categorized skills with visual representation
- Categories: Languages, Frontend, Backend, Databases, Mobile, Tools
- Animated skill bars or circular progress
- Hover effects for each skill

### 4. Experience Section
- Timeline design for education and experience
- SLIIT education details
- Freelance experience
- Project leadership roles
- Animated on scroll

### 5. Projects Section
- Grid layout with project cards
- Filter by technology (React, Node.js, Mobile, etc.)
- Project details on hover/click
- Links to GitHub and live demo (if available)
- Featured projects highlighted

### 6. Blog Section
- Grid of blog post cards
- Featured image, title, excerpt, date
- Tags for categorization
- Read time estimate
- Individual blog post pages with MDX rendering

### 7. Contact Section
- Contact form with validation
- Email, name, subject, message fields
- Social links
- Location info (optional)
- Success/error feedback

---

## Component Architecture

```mermaid
graph TD
    A[RootLayout] --> B[ThemeProvider]
    B --> C[Header]
    B --> D[Main Content]
    B --> E[Footer]
    
    D --> F[HomePage]
    D --> G[BlogPage]
    D --> H[ProjectsPage]
    D --> I[ContactPage]
    
    F --> J[Hero Section]
    F --> K[About Section]
    F --> L[Skills Section]
    F --> M[Experience Section]
    F --> N[Projects Section]
    F --> O[Blog Preview Section]
    F --> P[Contact Section]
    
    C --> Q[Navigation]
    C --> R[ThemeToggle]
    C --> S[MobileMenu]
```

---

## Features

### Dark Mode
- System preference detection
- Manual toggle with smooth transition
- Persisted in localStorage
- CSS variables for seamless switching

### Animations
- Scroll-triggered animations using Framer Motion
- Page transitions
- Hover effects on cards and buttons
- Loading states
- Typing animation in hero

### Responsive Design
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Hamburger menu for mobile
- Optimized touch targets

### SEO Optimization
- Meta tags for each page
- Open Graph tags for social sharing
- Structured data (JSON-LD)
- Sitemap generation
- Robots.txt

### Performance
- Image optimization with Next/Image
- Code splitting
- Lazy loading for images and components
- Minimal JavaScript bundle

---

## Data Files

### Personal Info (data/personal.ts)
```typescript
export const personalInfo = {
  name: "Lasitha Athulathmudali",
  title: "Software Engineering Undergraduate",
  email: "lasithaathulathmudali98@gmail.com",
  phone: "+94 71 141 1963",
  location: "Kandy, Sri Lanka",
  bio: "I am a highly motivated and adaptable undergraduate specializing in Software Engineering...",
  social: {
    github: "https://github.com/lasitha-dev",
    linkedin: "https://linkedin.com/in/lasitha-athulathmudali",
    email: "mailto:lasithaathulathmudali98@gmail.com"
  },
  resume: "/cv.pdf"
};
```

### Skills (data/skills.ts)
```typescript
export const skills = {
  languages: [
    { name: "Java", level: 85 },
    { name: "JavaScript", level: 90 },
    { name: "Python", level: 75 },
    { name: "Kotlin", level: 70 }
  ],
  frontend: [
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "React.js", level: 85 },
    { name: "Tailwind CSS", level: 80 }
  ],
  backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 85 }
  ],
  databases: [
    { name: "MongoDB", level: 80 },
    { name: "MySQL", level: 75 }
  ],
  mobile: [
    { name: "Android (Kotlin)", level: 75 },
    { name: "React Native", level: 70 }
  ],
  tools: [
    { name: "Git/GitHub", level: 90 },
    { name: "Docker", level: 70 },
    { name: "Kubernetes", level: 65 },
    { name: "Postman", level: 85 },
    { name: "Figma", level: 75 }
  ]
};
```

### Projects (data/projects.ts)
```typescript
export const projects = [
  {
    id: 1,
    title: "Fuel & Wash Station Management System",
    description: "A comprehensive management system for fuel stations and car wash services",
    longDescription: "Developed a complete management solution using the MERN stack...",
    image: "/images/projects/fuel-station.png",
    technologies: ["React.js", "Node.js", "MongoDB", "Express.js"],
    category: "fullstack",
    featured: true,
    github: "https://github.com/lasitha-dev/fuel-station",
    demo: null,
    highlights: [
      "Led Agile sprints and team coordination",
      "GitHub-based collaboration and code reviews",
      "RESTful API design and implementation"
    ]
  },
  {
    id: 2,
    title: "Microservices Food Ordering App",
    description: "A modular food ordering platform with microservices architecture",
    image: "/images/projects/food-order.png",
    technologies: ["MERN Stack", "Docker", "Kubernetes"],
    category: "fullstack",
    featured: true,
    github: "https://github.com/lasitha-dev/food-order",
    highlights: [
      "Service orchestration and communication",
      "Containerized deployment",
      "REST API design for microservices"
    ]
  },
  // ... more projects
];
```

---

## Implementation Phases

### Phase 1: Foundation
1. Initialize Next.js project with TypeScript
2. Configure Tailwind CSS with custom theme
3. Set up project structure
4. Create base layout components

### Phase 2: Core Components
1. Build UI component library
2. Implement theme provider and dark mode
3. Create navigation and header
4. Build footer component

### Phase 3: Page Sections
1. Hero section with animations
2. About section
3. Skills section with visual elements
4. Experience timeline
5. Projects showcase
6. Blog section
7. Contact form

### Phase 4: Blog System
1. Set up MDX processing
2. Create blog listing page
3. Create blog post template
4. Add sample blog posts

### Phase 5: Polish & Deploy
1. Add animations and transitions
2. SEO optimization
3. Performance optimization
4. Testing and bug fixes
5. Deployment to Vercel

---

## Sample Blog Posts to Create

1. **"My Journey into Software Engineering"**
   - Introduction and background
   - Why I chose software engineering
   - My learning path

2. **"Building a Microservices Architecture with MERN"**
   - Technical deep dive
   - Challenges faced
   - Lessons learned

3. **"From Academic Projects to Real-World Applications"**
   - Bridging the gap
   - Practical insights
   - Advice for students

---

## Deployment Checklist

- [ ] Environment variables configured
- [ ] Production build successful
- [ ] Images optimized
- [ ] SEO meta tags verified
- [ ] Mobile responsiveness tested
- [ ] Dark mode working correctly
- [ ] Contact form functional
- [ ] Blog posts rendering correctly
- [ ] Performance score > 90 (Lighthouse)
- [ ] Accessibility score > 90 (Lighthouse)

---

## Future Enhancements

1. **Analytics Integration** - Google Analytics or Plausible
2. **Newsletter** - Email subscription for blog updates
3. **Project Case Studies** - Detailed project breakdowns
4. **Testimonials** - Recommendations from colleagues/clients
5. **Interactive Resume** - Downloadable and web-based
6. **Multi-language Support** - Internationalization
7. **CMS Integration** - Contentful or Sanity for blog management
