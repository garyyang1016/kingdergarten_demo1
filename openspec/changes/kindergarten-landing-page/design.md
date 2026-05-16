## Context

Brand new project with no existing codebase. The kindergarten needs a single-page landing site to establish online presence, communicate values, and collect visit bookings. No backend infrastructure exists yet.

## Goals / Non-Goals

**Goals:**
- Build a responsive single-page landing page with all requested sections
- Implement warm blue/yellow theme with joyful visual design
- Create a visit booking form with client-side validation
- Ensure mobile, tablet, and desktop responsiveness
- Keep the implementation simple and deployable as a static site

**Non-Goals:**
- Backend integration (form submission is client-side only for now)
- CMS or admin panel
- Multi-page routing
- Authentication or user accounts
- SEO optimization (basic meta tags only)
- Analytics or tracking

## Decisions

### Tech Stack: React + TypeScript + Vite + CSS Modules

- **React**: Component-based architecture maps well to the section-based page structure
- **TypeScript**: Type safety for form handling and props
- **Vite**: Fast dev server and optimized production builds
- **CSS Modules**: Scoped styles without runtime cost; CSS custom properties for theming
- **No UI library**: Landing page has unique visual identity; custom CSS provides full design control

**Alternatives considered:**
- *Plain HTML/CSS*: Faster to deploy but harder to maintain as the site grows with more interactive features
- *Next.js*: Overkill for a static single-page site; adds deployment complexity
- *Tailwind CSS*: Utility-first approach conflicts with creating a unique branded visual identity

### Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Header/          # Navigation bar
│   │   ├── Hero/            # Hero banner
│   │   └── Footer/          # Site footer
│   ├── sections/
│   │   ├── TeachingPhilosophy/
│   │   ├── CourseIntroduction/
│   │   ├── FutureDevelopment/
│   │   ├── TeacherShowcase/
│   │   └── VisitBooking/
│   ├── ui/
│   │   ├── Button/
│   │   ├── Input/
│   │   └── SectionTitle/
│   └── icons/               # SVG icon components
├── styles/
│   ├── global.css           # CSS reset, custom properties, typography
│   └── variables.css        # Theme tokens
├── App.tsx
└── main.tsx
```

### Theme System

CSS custom properties for consistent blue/yellow theming:

| Token | Value | Usage |
|-------|-------|-------|
| `--color-primary` | `#4A90D9` | Primary blue - buttons, links, accents |
| `--color-primary-dark` | `#3A7BC8` | Hover states, header background |
| `--color-primary-light` | `#D6E9F8` | Light blue backgrounds |
| `--color-accent` | `#F5C842` | Yellow accent - highlights, decorative elements |
| `--color-accent-light` | `#FFF3CD` | Light yellow backgrounds |
| `--color-text` | `#333333` | Body text |
| `--color-text-light` | `#666666` | Secondary text |
| `--color-white` | `#FFFFFF` | Backgrounds, cards |
| `--font-heading` | `'Noto Sans TC', sans-serif` | Chinese-optimized heading font |
| `--font-body` | `'Noto Sans TC', sans-serif` | Body text |
| `--radius` | `16px` | Rounded corners for warmth |

### Responsive Breakpoints

- **Mobile**: < 768px (single column, stacked layout)
- **Tablet**: 768px - 1024px (two-column grids where appropriate)
- **Desktop**: > 1024px (max-width container at 1200px)

### Visit Booking Form

- Fields: parent name, phone, email, preferred date, child age, message
- Client-side validation with error messages
- Submit button with loading state
- Success state after submission (no actual API call)

## Risks / Trade-offs

- **[No backend for form]** → Form data is lost on page refresh. Acceptable for MVP; add API endpoint in a follow-up change.
- **[Chinese font loading]** → Noto Sans TC is ~2MB via Google Fonts. Use `font-display: swap` to prevent layout shift; consider self-hosting a subset later.
- **[Static content]** → Content changes require code deployment. Acceptable for initial launch; add CMS later if needed.
