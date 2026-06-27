# Shahzaman Ahmad - Portfolio Website

A minimal, dark-themed portfolio website showcasing AI/ML expertise, full-stack development projects, technical skills, and professional work. Built with React, TypeScript, Tailwind CSS, and featuring dynamic GitHub integration.

**Live Site:** [marcusfolio-becuy57t.manus.space](https://marcusfolio-becuy57t.manus.space)

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization Guide](#customization-guide)
- [Sections Overview](#sections-overview)
- [Deployment](#deployment)
- [Performance](#performance)
- [Future Enhancements](#future-enhancements)

---

## ✨ Features

### Core Sections

**Hero Section**
- Professional profile photo with neon green glow effect
- Responsive two-column layout (desktop) / single column (mobile)
- 17-technology tech stack display with emoji icons
- Call-to-action buttons (GitHub, Explore Projects)
- Animated scroll indicator

**Featured Projects**
- 6 showcase projects with detailed descriptions
- Technology filtering system (multi-select support)
- Project cards with images, tags, and dual action buttons
- Featured badge for flagship projects
- "📋 Case Study" modal for Movie Recommendation System
- Clickable technology tags for filtering

**Technical Skills**
- 6 skill categories: AI & Machine Learning, Frontend, Backend, Database & SQL, DevOps & Deployment, Tools & Frameworks
- Animated proficiency bars with gradient effects
- Core competencies section
- Statistics display (years of experience, projects completed, open-source contributions)

**Latest Articles**
- 6 technical blog posts with metadata
- Article cards showing title, excerpt, date, author, read time
- Topic tags for categorization
- "View All Articles" call-to-action

**GitHub Activity**
- Dynamic repository fetching from GitHub API
- Top repositories sorted by stars
- Aggregate statistics (total stars, forks, public projects)
- Real-time data updates
- Direct links to repositories

**Contact Section**
- Email contact form
- Resume download button
- Social media links (GitHub, LinkedIn, Twitter, Email)
- Professional footer

---

## 🛠 Tech Stack

### Frontend
- **React 19** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling with custom theme
- **Vite** - Build tool and dev server
- **Lucide React** - Icon library
- **shadcn/ui** - Component library

### Backend & API
- **Node.js & Express** - Server runtime
- **tRPC** - Type-safe API layer
- **GitHub API** - Repository data fetching

### Database
- **MySQL/TiDB** - Data persistence
- **Drizzle ORM** - Database toolkit

### Deployment
- **Manus** - Hosting platform with autoscaling
- **Custom domain** - marcusfolio-becuy57t.manus.space

---

## 📁 Project Structure

```
marcus-chen-portfolio/
├── client/
│   ├── public/
│   │   ├── favicon.ico
│   │   └── robots.txt
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx              # Navigation header
│   │   │   ├── Hero.tsx                # Hero section with profile photo
│   │   │   ├── Projects.tsx            # Featured projects with filtering
│   │   │   ├── Skills.tsx              # Technical skills matrix
│   │   │   ├── Blog.tsx                # Latest articles section
│   │   │   ├── GitHub.tsx              # GitHub activity section
│   │   │   ├── Footer.tsx              # Contact & footer section
│   │   │   ├── MovieRecommenderCaseStudy.tsx  # Case study modal
│   │   │   └── ui/                     # shadcn/ui components
│   │   ├── pages/
│   │   │   ├── Home.tsx                # Main landing page
│   │   │   └── NotFound.tsx            # 404 page
│   │   ├── contexts/
│   │   │   └── ThemeContext.tsx        # Dark theme provider
│   │   ├── lib/
│   │   │   └── trpc.ts                 # tRPC client setup
│   │   ├── App.tsx                     # Main app component
│   │   ├── main.tsx                    # React entry point
│   │   └── index.css                   # Global styles & theme
│   └── index.html                      # HTML template
├── server/
│   ├── routers.ts                      # tRPC API routes
│   ├── db.ts                           # Database queries
│   ├── storage.ts                      # S3 storage helpers
│   └── _core/                          # Framework internals
├── drizzle/
│   ├── schema.ts                       # Database schema
│   └── migrations/                     # Database migrations
├── shared/
│   ├── const.ts                        # Shared constants
│   └── types.ts                        # Shared types
├── package.json                        # Dependencies
├── tsconfig.json                       # TypeScript config
├── tailwind.config.ts                  # Tailwind configuration
├── vite.config.ts                      # Vite configuration
└── README.md                           # This file
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm
- Git
- GitHub account (for API integration)

### Installation

1. **Clone and navigate to project**
   ```bash
   cd /home/ubuntu/marcus-chen-portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   - The project uses pre-configured secrets from Manus
   - Key variables: `DATABASE_URL`, `JWT_SECRET`, `VITE_APP_ID`, `OAUTH_SERVER_URL`

4. **Initialize database**
   ```bash
   pnpm db:push
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000/api/trpc

6. **Build for production**
   ```bash
   pnpm build
   ```

---

## 🎨 Customization Guide

### Update Personal Information

**Hero Section** (`client/src/components/Hero.tsx`)
- Change name: Update `<h1>` text
- Update tagline: Modify description paragraph
- Change GitHub link: Update `href="https://github.com/shazam16"`
- Add/remove tech stack: Modify `techStack` array

**Profile Photo** (`client/src/components/Hero.tsx`)
- Replace image URL: Change `src="/manus-storage/1000016746_614a8565.webp"`
- Upload new photo: Use `manus-upload-file --webdev your-photo.jpg`

**Contact Information** (`client/src/components/Footer.tsx`)
- Email: Update `ahmadshahzaman444@gmail.com`
- LinkedIn: Update LinkedIn URL
- Twitter/Social: Update social media links
- Resume: Replace resume PDF file

### Update Projects

**Featured Projects** (`client/src/components/Projects.tsx`)
- Edit project data in `projects` array
- Update `title`, `description`, `tags`, `liveUrl`, `repoUrl`
- Add/remove projects by modifying the array
- Update project images: Upload new images and update `image` URLs

**Project Images**
```bash
# Upload new project image
manus-upload-file --webdev /path/to/project-image.png

# Use returned URL in projects array
image: '/manus-storage/project-image_xxxxx.png'
```

### Update Skills

**Technical Skills Matrix** (`client/src/components/Skills.tsx`)
- Modify skill categories in `skillCategories` array
- Update proficiency percentages
- Add/remove skills as needed
- Adjust category names and descriptions

### Update Blog Articles

**Latest Articles** (`client/src/components/Blog.tsx`)
- Edit articles in `articles` array
- Update `title`, `excerpt`, `date`, `author`, `readTime`, `topic`
- Add new articles by extending the array
- Update article links to point to your blog platform

### Update GitHub Integration

**GitHub Username** (`client/src/components/GitHub.tsx`)
- Change GitHub username in API call: `https://api.github.com/users/shazam16/repos`
- Replace `shazam16` with your GitHub username

### Customize Colors & Theme

**Color Palette** (`client/src/index.css`)
```css
/* Update CSS variables in :root and .dark */
--accent: #00FF41;           /* Neon green */
--background: #000000;        /* Black */
--foreground: #FFFFFF;        /* White */
--secondary: #1a1a1a;         /* Dark gray */
```

**Tailwind Theme** (`tailwind.config.ts`)
- Modify color values in `theme.extend.colors`
- Update spacing, typography, and other design tokens

---

## 📑 Sections Overview

### 1. Hero Section
The first impression of your portfolio. Features your professional photo, name, tagline, tech stack, and primary CTAs. Responsive design adapts from two-column desktop to single column mobile.

**Key Files:** `Hero.tsx`, `index.css`

### 2. Featured Projects
Showcase your best work with detailed project cards. Includes filtering by technology, featured badges, and a case study modal for deep dives into specific projects.

**Key Features:**
- Multi-select technology filtering
- Clickable tags for filtering
- Featured project badges
- Case study modal with architecture diagrams
- Live demo and repository links

**Key Files:** `Projects.tsx`, `MovieRecommenderCaseStudy.tsx`

### 3. Technical Skills
Display your expertise across multiple domains with animated proficiency bars. Organized by category for easy scanning.

**Key Features:**
- 6 skill categories
- Animated gradient bars
- Core competencies section
- Statistics display

**Key Files:** `Skills.tsx`

### 4. Latest Articles
Share your technical writing and insights. Display blog posts with metadata and topic tags.

**Key Features:**
- Article cards with metadata
- Read time estimation
- Topic-based categorization
- Links to full articles

**Key Files:** `Blog.tsx`

### 5. GitHub Activity
Real-time integration with GitHub API to display your repositories, stars, and contribution activity.

**Key Features:**
- Dynamic repository fetching
- Star count and fork metrics
- Aggregate statistics
- Last updated timestamps

**Key Files:** `GitHub.tsx`

### 6. Contact & Footer
Professional footer with contact form, resume download, and social links.

**Key Features:**
- Contact form
- Resume download
- Social media links
- Copyright information

**Key Files:** `Footer.tsx`

---

## 🌐 Deployment

### Current Hosting
- **Platform:** Manus (Autoscale)
- **Domain:** marcusfolio-becuy57t.manus.space
- **Status:** Live and accessible

### Deployment Process

1. **Create Checkpoint** (required before publishing)
   ```bash
   # Checkpoint is automatically created after major changes
   ```

2. **Publish to Manus**
   - Click "Publish" button in Manus Management UI
   - Select checkpoint to deploy
   - Wait for deployment to complete (typically 2-5 minutes)

3. **Custom Domain** (optional)
   - Go to Settings → Domains in Management UI
   - Purchase or bind custom domain
   - Update DNS records as instructed
   - Wait for DNS propagation (up to 48 hours)

### Build & Deployment Commands

```bash
# Development build
pnpm dev

# Production build
pnpm build

# Start production server
pnpm start

# Run tests
pnpm test
```

---

## ⚡ Performance

### Optimization Strategies

**Image Optimization**
- All images stored in S3 via `/manus-storage/`
- Automatic CDN delivery
- Lazy loading on scroll
- WebP format for better compression

**Code Splitting**
- React components lazy-loaded
- Modular component architecture
- Efficient bundling with Vite

**Caching**
- GitHub API data cached on server
- Static assets cached via CDN
- Browser caching for repeat visits

**Lighthouse Metrics** (Target)
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 100

---

## 🔮 Future Enhancements

### Planned Features

1. **Contact Form Backend**
   - Wire up email sending (SendGrid/Nodemailer)
   - Form validation and error handling
   - Email notifications to ahmadshahzaman444@gmail.com

2. **Additional Case Studies**
   - E-Commerce Platform deep dive
   - E-Learning Dashboard architecture
   - Performance metrics and benchmarks

3. **GitHub Contribution Graph**
   - Display contribution heatmap
   - Show commit activity over time
   - Integrate GitHub GraphQL API

4. **Blog Platform Integration**
   - Connect to Medium, Dev.to, or Hashnode
   - Auto-fetch latest articles
   - Display full article previews

5. **Testimonials Section**
   - Add client/collaborator quotes
   - Rotating testimonial carousel
   - Social proof elements

6. **Analytics Integration**
   - Track visitor engagement
   - Monitor popular sections
   - Optimize based on user behavior

7. **Dark/Light Theme Toggle**
   - User preference persistence
   - Smooth theme transitions
   - System preference detection

8. **Search Functionality**
   - Search projects by name/description
   - Filter articles by topic
   - Full-text search across content

---

## 📝 Content Guidelines

### Project Descriptions
- Keep descriptions concise (2-3 sentences)
- Highlight key technologies used
- Emphasize business impact or technical achievement
- Include metrics when possible (e.g., "95% accuracy", "1000+ users")

### Blog Articles
- Target 3-5 minute read time
- Use clear, technical language
- Include code examples where relevant
- Link to related projects or resources

### Skills & Proficiency
- Be honest about proficiency levels
- Update regularly as you learn new technologies
- Focus on technologies used in real projects
- Remove outdated technologies

---

## 🔐 Security & Privacy

### Best Practices
- GitHub API key never exposed in frontend code
- Sensitive data stored server-side only
- CORS properly configured
- No personal information in public repositories
- Resume download served securely

### Environment Variables
All sensitive variables are managed through Manus:
- `DATABASE_URL` - Database connection
- `JWT_SECRET` - Session signing
- `VITE_APP_ID` - OAuth application ID
- `OAUTH_SERVER_URL` - OAuth provider URL

---

## 🐛 Troubleshooting

### Common Issues

**GitHub API Rate Limiting**
- GitHub allows 60 requests/hour for unauthenticated requests
- Solution: Implement server-side caching
- Consider using GitHub Personal Access Token for higher limits

**Images Not Loading**
- Verify image URLs are correct in component files
- Check S3 storage path format: `/manus-storage/filename_hash.ext`
- Ensure images are uploaded using `manus-upload-file --webdev`

**Styling Issues**
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server: `pnpm dev`
- Verify Tailwind CSS is properly configured
- Check for CSS variable overrides

**Build Errors**
- Run `pnpm install` to ensure all dependencies installed
- Check TypeScript errors: `pnpm check`
- Review console output for specific error messages

---

## 📞 Support & Resources

### Documentation
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [tRPC Documentation](https://trpc.io/docs)
- [Vite Guide](https://vitejs.dev/guide/)

### GitHub Integration
- [GitHub REST API](https://docs.github.com/en/rest)
- [GitHub GraphQL API](https://docs.github.com/en/graphql)

### Deployment
- [Manus Documentation](https://docs.manus.im)
- [Custom Domain Setup](https://docs.manus.im/custom-domains)

---

## 📄 License

This portfolio website is personal work. Feel free to use it as a template for your own portfolio, but please customize all content to reflect your own work and experience.

---

## ✅ Quick Reference

### Common Commands
```bash
# Development
pnpm dev              # Start dev server
pnpm check            # TypeScript check
pnpm test             # Run tests
pnpm format           # Format code

# Database
pnpm db:push          # Apply migrations
pnpm db:studio        # Open database UI

# Production
pnpm build            # Build for production
pnpm start            # Start production server

# Utilities
manus-upload-file --webdev <file>  # Upload assets
```

### File Locations
- **Components:** `client/src/components/`
- **Styles:** `client/src/index.css`
- **Database:** `drizzle/schema.ts`
- **API Routes:** `server/routers.ts`
- **Environment:** Managed by Manus (no .env file)

### Key Customization Points
1. Hero section: `Hero.tsx`
2. Projects: `Projects.tsx`
3. Skills: `Skills.tsx`
4. Contact: `Footer.tsx`
5. Colors: `index.css` (CSS variables)
6. GitHub username: `GitHub.tsx`

---

**Last Updated:** June 26, 2026  
**Version:** 1.0.0  
**Author:** Shahzaman Ahmad

For questions or updates, contact: ahmadshahzaman444@gmail.com
