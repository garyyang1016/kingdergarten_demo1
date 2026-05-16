## ADDED Requirements

### Requirement: Page Navigation Header

The landing page SHALL include a fixed navigation header with the kindergarten logo/name and smooth-scroll anchor links to each page section. The header MUST remain visible at the top of the viewport during scrolling.

#### Scenario: Desktop navigation renders all links

- **WHEN** the page loads on a viewport wider than 768px
- **THEN** the header displays the kindergarten name on the left and visible navigation links (教學理念, 課程介紹, 未來發展, 師資介紹, 預約參觀) on the right

#### Scenario: Mobile navigation uses hamburger menu

- **WHEN** the page loads on a viewport narrower than 768px
- **THEN** the header displays the kindergarten name and a hamburger menu icon; navigation links are hidden until the icon is clicked

#### Scenario: Navigation link scrolls to section

- **WHEN** a user clicks a navigation link
- **THEN** the page smoothly scrolls to the corresponding section with the header offset accounted for

### Requirement: Hero Banner

The landing page SHALL display a hero banner at the top featuring the kindergarten name, a warm tagline, and a call-to-action button linking to the visit booking section. The hero MUST use the primary blue background with yellow accent elements.

#### Scenario: Hero banner renders on page load

- **WHEN** the page loads
- **THEN** the hero banner is the first visible content with the kindergarten name, tagline text, and a CTA button labeled "預約參觀"

#### Scenario: CTA button navigates to booking

- **WHEN** a user clicks the CTA button in the hero
- **THEN** the page scrolls smoothly to the visit booking section

### Requirement: Footer

The landing page SHALL include a footer with copyright information, contact details (phone, email, address), and social media placeholder links.

#### Scenario: Footer displays at page bottom

- **WHEN** the user scrolls to the bottom of the page
- **THEN** the footer is visible with copyright text, contact phone, email, address, and social icon placeholders

### Requirement: Responsive Layout

The landing page SHALL adapt its layout for mobile (320px+), tablet (768px+), and desktop (1024px+) viewports. Content MUST remain readable and usable at all breakpoints.

#### Scenario: Mobile layout is single column

- **WHEN** the page is viewed on a device narrower than 768px
- **THEN** all sections display in a single-column layout with appropriate padding and no horizontal overflow

#### Scenario: Desktop layout uses max-width container

- **WHEN** the page is viewed on a device wider than 1024px
- **THEN** content is centered within a 1200px max-width container with larger spacing and multi-column layouts where appropriate

### Requirement: Blue and Yellow Theme

The landing page SHALL use a blue-primary (#4A90D9) and yellow-accent (#F5C842) color scheme with rounded corners and friendly typography to create a warm, joyful atmosphere.

#### Scenario: Primary elements use blue

- **WHEN** the page renders
- **THEN** the header, hero background, primary buttons, and section title decorations use shades of the primary blue color

#### Scenario: Accent elements use yellow

- **WHEN** the page renders
- **THEN** decorative elements, highlights, and hover effects use the yellow accent color sparingly

#### Scenario: Rounded corners on cards and buttons

- **WHEN** content cards or buttons render
- **THEN** they display with 16px border-radius for a soft, child-friendly appearance
