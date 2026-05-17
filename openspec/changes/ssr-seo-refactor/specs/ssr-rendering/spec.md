## ADDED Requirements

### Requirement: Page renders server-side HTML

The landing page SHALL render complete HTML content on the server before sending to the browser. A crawler requesting the page URL MUST receive the full text content of all sections (Hero, TeachingPhilosophy, CourseIntroduction, FutureDevelopment, TeacherShowcase, VisitBooking) in the initial HTML response, not an empty shell.

#### Scenario: Crawler receives full page content

- **WHEN** a GET request is made to the page URL without JavaScript execution
- **THEN** the HTML response contains all section headings (快樂陽光幼兒園, 教學理念, 課程介紹, 未來發展, 師資介紹, 預約參觀) and their text content in the body

#### Scenario: Browser receives hydrated interactive page

- **WHEN** a browser loads the page with JavaScript enabled
- **THEN** the initial HTML is rendered by SSR, React hydrates the DOM, and all interactive elements (booking form, navigation links, hamburger menu) become functional

### Requirement: Vike framework integration

The frontend build SHALL use Vike (`vike` and `vike-react`) as the SSR framework. The Vite config MUST register Vike's plugin. The existing `index.html` SHALL be replaced by Vike's page convention (`pages/index/+Page.tsx`) and layout system (`pages/_default/+Layout.tsx`).

#### Scenario: Vite builds SSR bundle

- **WHEN** `npx vite build` is executed
- **THEN** the build output includes both client-side assets and server-side rendering functions compatible with Vercel serverless

#### Scenario: Dev server supports SSR

- **WHEN** `npx vite dev` is executed
- **THEN** the dev server renders pages server-side and hot-reloads work for both server and client code

### Requirement: Clients-only component wrapping

Components that access browser-only APIs (window, document) SHALL be wrapped in Vike's `ClientOnly` component or guard with `useEffect` so they do not execute during server-side rendering.

#### Scenario: Booking form renders on client only during SSR hydration

- **WHEN** the page is rendered server-side
- **THEN** the booking form placeholder renders without attempting to access `fetch` or the DOM and the full interactive form becomes available after client hydration
