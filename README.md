# BMS College of Engineering - Interactive University Website

A futuristic, highly interactive, and scalable university website built with Next.js, Three.js, and modern web technologies. Featuring immersive 3D experiences, AI chatbot with voice support, and a comprehensive digital campus experience.

## Features

### Core Pages & Components

- **Landing Page**: Full-screen immersive hero section with interactive 3D particle animation
- **Navigation**: Sticky responsive navbar with dark/light mode toggle and animated menu
- **About Section**: Mission & vision with animated timeline of milestones
- **Departments**: Interactive grid layout showcasing 6 engineering programs
- **Admissions**: Step-by-step admission process, eligibility checker, and application form
- **Campus Life**: Facilities showcase, clubs listing, and filterable gallery
- **Virtual Campus Tour**: Interactive 3D campus experience with controls
- **Contact Page**: Contact form with integrated contact information

### Advanced Features

- **3D Graphics**: Three.js integration for interactive 3D scenes and particle systems
- **AI Chatbot**: Floating chatbot widget with multilingual support (English, Hindi, Kannada)
- **Voice Interaction**: Web Speech API for voice input and text-to-speech output
- **Dark/Light Mode**: Theme toggle with system preference detection using next-themes
- **Animations**: Smooth page transitions and scroll-triggered animations with Framer Motion
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **SEO Optimized**: Proper metadata and structured content

## Tech Stack

### Frontend
- **Framework**: Next.js 16 with App Router
- **UI Framework**: React 19
- **Styling**: Tailwind CSS with custom design tokens
- **3D Graphics**: Three.js (r128)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Theme**: next-themes for dark mode

### Development Tools
- **Language**: TypeScript
- **Package Manager**: npm (with package-lock.json)
- **Build**: Next.js native build system with Turbopack

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx               # Landing page
│   ├── globals.css            # Global styles and design tokens
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── departments/
│   │   └── page.tsx          # Departments page
│   ├── admissions/
│   │   └── page.tsx          # Admissions page
│   ├── campus-life/
│   │   └── page.tsx          # Campus life page
│   ├── campus-tour/
│   │   └── page.tsx          # 3D campus tour
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   └── providers.tsx          # Theme provider wrapper
├── components/
│   ├── Navbar.tsx            # Navigation component
│   ├── Hero.tsx              # Landing hero section
│   ├── Hero3D.tsx            # 3D particle background
│   ├── Features.tsx          # Features section
│   ├── Stats.tsx             # Statistics section
│   ├── ThemeToggle.tsx       # Dark mode toggle
│   ├── Chatbot.tsx           # AI chatbot widget
│   ├── Campus3D.tsx          # 3D campus tour
│   ├── about/
│   │   ├── AboutHero.tsx     # About page hero
│   │   ├── Mission.tsx       # Values section
│   │   └── Timeline.tsx      # Timeline component
│   ├── departments/
│   │   ├── DepartmentsHero.tsx
│   │   └── DepartmentsGrid.tsx
│   ├── admissions/
│   │   ├── AdmissionsHero.tsx
│   │   ├── AdmissionProcess.tsx
│   │   ├── EligibilityChecker.tsx
│   │   └── AdmissionForm.tsx
│   ├── campus/
│   │   ├── CampusHero.tsx
│   │   ├── Facilities.tsx
│   │   └── CampusGallery.tsx
│   └── contact/
│       ├── ContactHero.tsx
│       └── ContactForm.tsx
├── lib/
│   ├── chatbot-context.tsx    # Chatbot state management
│   └── translations.ts        # Multilingual content
├── next.config.js            # Next.js configuration
├── tailwind.config.ts        # Tailwind CSS config
├── tsconfig.json             # TypeScript config
└── postcss.config.js         # PostCSS configuration
```

## Installation & Setup

### Prerequisites
- Node.js 18+ or higher
- npm, yarn, or pnpm

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/likithha500/bmsce-web.git
   cd bmsce-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## Building for Production

```bash
npm run build
npm start
```

The website will be optimized and ready for deployment.

## Features Documentation

### Interactive 3D Scenes

The website includes two main 3D experiences:

1. **Landing Page 3D Background**: Animated particle system that creates an engaging hero backdrop
2. **Campus Tour**: Fully navigable 3D campus model with buildings, trees, and lighting effects
   - Drag to rotate camera
   - Scroll to zoom in/out
   - Interactive building information

### AI Chatbot

The floating chatbot widget provides intelligent responses to student queries:

- **Multilingual Support**: English, Hindi, and Kannada
- **Voice Input**: Click the microphone button to speak queries
- **Text-to-Speech**: Chatbot responses are read aloud
- **Context-Aware**: Responds to questions about admissions, courses, facilities, fees, and contact information
- **Suggestion Buttons**: Quick access to common topics

### Dark/Light Mode

- Automatic theme detection based on system preferences
- Manual toggle available in navbar
- Smooth transitions between themes
- All colors use CSS custom properties for easy theming

### Responsive Design

- Mobile-first approach ensuring excellent mobile experience
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly navigation and interactive elements
- Optimized performance on all devices

## Design System

### Color Palette

- **Primary**: Blue (#3b82f6)
- **Secondary**: Slate (#f1f5f9)
- **Accent**: Purple (#8b5cf6)
- **Background**: White/Dark slate
- **Muted**: Gray tones for secondary text

### Typography

- **Display Font**: Poppins (headings)
- **Body Font**: Inter (body text)
- **Line Height**: 1.6-1.8 for readability

### Spacing System

Uses Tailwind's spacing scale (p-4 = 1rem, gap-6 = 1.5rem, etc.)

## Performance Optimization

- Lazy loading for images and components
- Optimized Three.js scene rendering
- CSS animations for smooth 60fps performance
- Built-in Next.js image optimization
- Minified and compressed assets

## Browser Compatibility

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Development Guidelines

### Adding New Pages

1. Create folder in `app/` directory
2. Add `page.tsx` with proper metadata
3. Create component files in `components/`
4. Import components in page.tsx

### Component Best Practices

- Use TypeScript for type safety
- Implement accessibility (ARIA labels, semantic HTML)
- Use Framer Motion for animations
- Leverage Tailwind utility classes
- Keep components modular and reusable

### Styling

- Use design tokens for colors (--primary, --accent, etc.)
- Follow the Tailwind class naming conventions
- Keep custom CSS minimal
- Use glass-morphism class for transparent elements

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel automatically detects Next.js and deploys
4. Custom domain configuration available

### Other Platforms

The project can be deployed to any platform supporting Node.js:
- AWS Amplify
- Netlify
- Railway
- Render
- DigitalOcean

Build output goes to `.next/` directory.

## API Ready Architecture

The backend is prepared for integration with:
- Node.js REST APIs for form submissions
- Database integration for admissions data
- Email service for contact forms
- AI API integration for enhanced chatbot responses

## Future Enhancements

- Real-time chat with admin support
- Student portal login system
- Event calendar integration
- Alumni network section
- Virtual classroom integration
- Placement statistics dashboard
- Scholarship information system

## Contributing

1. Create a feature branch
2. Make your changes
3. Push to your fork
4. Submit a pull request

## License

ISC License - See LICENSE file for details

## Support

For issues, questions, or suggestions:
- Email: admissions@bmsce.edu
- GitHub Issues: [Project Issues](https://github.com/likithha500/bmsce-web/issues)

## Credits

Built with Next.js, React, Three.js, Framer Motion, and Tailwind CSS.

Design inspired by modern educational institution websites with emphasis on interactivity and user engagement.

---

**Last Updated**: 2024
**Version**: 1.0.0
