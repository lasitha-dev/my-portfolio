# Lasitha Athulathmudali - Portfolio Website

A modern, responsive, and visually stunning portfolio website built with Next.js 14, TypeScript, Tailwind CSS, and Framer Motion.

![Portfolio Preview](./public/og-image.png)

## ✨ Features

- 🌓 **Dark Mode** - System preference detection with manual toggle
- 📱 **Responsive Design** - Mobile-first approach with beautiful UI on all devices
- ⚡ **Fast Performance** - Optimized with Next.js Image, code splitting, and lazy loading
- 🎨 **Modern UI** - Beautiful gradients, animations, and glass morphism effects
- 📝 **Blog Section** - MDX-powered blog with syntax highlighting
- 📬 **Contact Form** - Validated form with React Hook Form and Zod
- 🔍 **SEO Optimized** - Meta tags, Open Graph, and structured data
- ♿ **Accessible** - Built with accessibility best practices

## 🛠 Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Deployment**: [Vercel](https://vercel.com/)

## 📁 Project Structure

```
portfolio/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── blog/               # Blog pages
│   │   ├── page.tsx        # Blog listing
│   │   └── [slug]/         # Individual blog posts
├── components/
│   ├── ui/                 # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   └── Badge.tsx
│   ├── layout/             # Layout components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/           # Page sections
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   └── Contact.tsx
│   └── shared/             # Shared components
│       ├── ThemeProvider.tsx
│       └── ThemeToggle.tsx
├── data/                   # Static data
│   ├── personal.ts         # Personal information
│   ├── skills.ts           # Skills data
│   ├── projects.ts         # Projects data
│   └── experience.ts       # Experience data
├── lib/                    # Utility functions
│   └── utils.ts
├── types/                  # TypeScript types
│   └── index.ts
└── public/                 # Static assets
    └── images/
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 Customization

### Personal Information
Edit `data/personal.ts` to update your name, title, bio, and social links.

### Skills
Edit `data/skills.ts` to update your technical and soft skills.

### Projects
Edit `data/projects.ts` to add or modify your projects.

### Experience
Edit `data/experience.ts` to update your work experience and education.

### Blog Posts
Add new blog posts in `app/blog/[slug]/page.tsx` or create MDX files in `content/blog/`.

### Styling
- Global styles: `app/globals.css`
- Tailwind config: `tailwind.config.ts`
- Theme colors can be customized in the Tailwind config.

## 🎨 Color Scheme

The portfolio uses a modern gradient color scheme:

- **Primary**: Indigo (#6366f1)
- **Secondary**: Violet (#8b5cf6)
- **Accent**: Cyan (#06b6d4)

These can be customized in `tailwind.config.ts`.

## 📦 Build for Production

```bash
npm run build
```

Then run the production build:

```bash
npm run start
```

## 🚀 Deploy to Vercel

The easiest way to deploy your portfolio is to use [Vercel](https://vercel.com/):

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and configure the build settings
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/portfolio)

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Lucide](https://lucide.dev/) for beautiful icons
- [Vercel](https://vercel.com/) for hosting

---

Made with ❤️ by [Lasitha Athulathmudali](https://github.com/lasitha-dev)
