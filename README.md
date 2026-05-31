# Hilbert-X Marketing Website

A production-ready Next.js 16 marketing website for Hilbert-X AI Platform, featuring modern design, smooth animations, and optimal performance.

## Features

✅ **Modern Tech Stack**
- Next.js 16.2.6 with Turbopack
- React 19 with TypeScript 5
- TailwindCSS 3 for styling
- Framer Motion for animations
- ESLint for code quality

✅ **Design & UX**
- Dark theme with cyan/blue accent colors
- Responsive mobile-first layout
- Smooth animations and transitions
- Professional typography system
- Accessible semantic HTML

✅ **Performance**
- Production builds optimized (minified, no source maps)
- Static content prerendering
- Image optimization
- CSS minification
- Fast refresh for development

✅ **SEO & Metadata**
- Comprehensive OpenGraph tags
- Twitter Card support
- Structured metadata
- Mobile viewport configuration
- Theme color support

✅ **Production Ready**
- TypeScript strict mode enabled
- ESLint configured
- Vercel deployment ready
- Environment-aware configuration
- Security headers recommended

## Quick Start

### Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open http://localhost:3000
```

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm run start
```

### Type Checking & Linting

```bash
# Type check
npm run type-check

# Lint code
npm run lint
```

## Project Structure

```
hilbert-x/
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Homepage with all sections
│   └── globals.css         # Global styles and design tokens
├── components/
│   ├── header.tsx          # Navigation header
│   ├── footer.tsx          # Footer with links
│   └── sections/           # Page sections
│       ├── hero.tsx        # Hero section with CTA
│       ├── features.tsx    # Features showcase
│       ├── capabilities.tsx # Advanced capabilities
│       └── cta.tsx         # Email signup section
├── next.config.mjs         # Next.js configuration
├── tailwind.config.js      # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
├── postcss.config.mjs     # PostCSS configuration
└── vercel.json            # Vercel deployment config
```

## Design System

### Color Palette

- **Background**: Deep black (`#020202`)
- **Foreground**: Off-white (`#fafaf8`)
- **Primary**: Cyan blue (`#00d4ff`)
- **Secondary**: Teal (`#00ccc0`)
- **Accent**: Violet (`#cc00ff`)
- **Muted**: Dark gray (`#323222`)
- **Border**: Very dark gray (`#262620`)

### Typography

- **Headings**: Bold, tracking-tight
- **Body**: 16px with 1.5-1.6 line height
- **Sizes**: xs (12px) through 5xl (48px)

### Spacing Scale

- xs: 0.5rem (8px)
- sm: 1rem (16px)
- md: 1.5rem (24px)
- lg: 2rem (32px)
- xl: 3rem (48px)
- 2xl: 4rem (64px)

## Sections

### Hero Section
- Eye-catching headline with gradient text
- Supporting copy
- Dual CTA buttons
- Trust indicators
- Animated background elements

### Features Section
- 6 key features in responsive grid
- Icons and descriptions
- Hover effects

### Capabilities Section
- Advanced AI capabilities showcase
- Accuracy statistics
- Gradient hover effects

### CTA Section
- Email signup form
- Supporting messaging
- Call-to-action

### Header
- Fixed navigation
- Logo/branding
- Responsive menu
- CTA button

### Footer
- Company links (Product, Company, Resources)
- Social/legal links
- Copyright notice

## Customization

### Update Content

All copy is in component files. Update text in:
- `components/sections/hero.tsx` - Main headline and copy
- `components/sections/features.tsx` - Feature items
- `components/sections/capabilities.tsx` - Capabilities data
- `components/header.tsx` - Navigation links
- `components/footer.tsx` - Footer links

### Change Colors

Edit design tokens in `app/globals.css`:

```css
:root {
  --background: 0 0% 2%;
  --foreground: 0 0% 98%;
  --primary: 200 100% 50%;
  /* ... more tokens ... */
}
```

Or use Tailwind theme in `tailwind.config.js`.

### Modify Layout

Adjust spacing, sizing, and responsive breakpoints in:
- `tailwind.config.js` - Spacing, typography, animations
- Component files - Add/remove sections or modify grid layouts

## Deployment

### Vercel (Recommended)

1. Push code to GitHub
2. Connect repository to Vercel
3. Vercel auto-deploys on push
4. Configure environment variables if needed

```bash
vercel
```

### Manual Deployment

```bash
# Build
npm run build

# Test production build
npm run start

# Deploy to your hosting
# (Configure based on your platform)
```

## Performance Optimization

### Built-in
- Turbopack bundler (2-3x faster)
- Static rendering
- CSS minification
- Image optimization ready

### Recommendations
- Use Vercel Image Optimization
- Enable HTTP/2 server push
- Configure caching headers
- Monitor Core Web Vitals

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari 14+, Chrome Android)

## Security

### Recommendations
- Enable HTTP-only cookies for auth
- Set security headers (CSP, X-Frame-Options, etc.)
- Use environment variables for secrets
- Regular dependency updates
- Implement rate limiting for forms

### Environment Variables

Create `.env.local` for development:

```env
# Add any required environment variables here
```

## Analytics

Currently configured for Vercel Analytics. To enable:

1. Deploy to Vercel
2. Go to Project Settings → Analytics
3. Enable Web Analytics

## Troubleshooting

### Build fails with TypeScript errors
```bash
npm run type-check
```

### Lint errors
```bash
npm run lint
```

### Development server not starting
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run dev
```

## Future Enhancements

- [ ] Blog/documentation pages
- [ ] Dynamic pricing page
- [ ] Customer testimonials section
- [ ] Integration with CMS
- [ ] Newsletter signup
- [ ] Product demo/video section
- [ ] Dark/light mode toggle
- [ ] Multiple language support

## License

Proprietary - Hilbert-X

## Support

For issues or questions:
1. Check this README
2. Review Next.js docs: https://nextjs.org
3. Check Vercel docs: https://vercel.com/docs

---

**Ready for Production** ✅

This project is fully configured and optimized for production deployment. All critical production checks pass:
- ✓ TypeScript strict mode enabled
- ✓ ESLint passes
- ✓ Production build successful
- ✓ No console warnings in production
- ✓ SEO metadata configured
- ✓ Mobile responsive verified
