## ADDED Requirements

### Requirement: Teacher Profile Cards

The page SHALL include a 師資介紹 (Teacher Introduction) section displaying kindergarten teachers in a card grid layout. Each card MUST show a teacher photo, name, title, and specialization.

#### Scenario: Section displays teacher grid

- **WHEN** the user scrolls to the teacher showcase section
- **THEN** the section displays a heading "師資介紹", a brief introduction sentence, and a grid of teacher profile cards (at least 4 teachers)

#### Scenario: Teacher card shows profile information

- **WHEN** a teacher card renders
- **THEN** it displays a circular photo placeholder, the teacher's name, their title (e.g., 園長, 主教老師), and 2-3 specialization tags

#### Scenario: Teacher cards adjust grid columns

- **WHEN** the page is viewed on a viewport wider than 1024px
- **THEN** the grid displays 4 cards per row
- **WHEN** the page is viewed between 768px and 1024px
- **THEN** the grid displays 2 cards per row
- **WHEN** the page is viewed below 768px
- **THEN** the grid displays 1 card per row

### Requirement: Teacher Card Visual Design

Teacher cards SHALL use a warm card style with a white background, subtle shadow, and rounded corners consistent with the overall theme.

#### Scenario: Hover effect on teacher cards

- **WHEN** a user hovers over a teacher card on a non-touch device
- **THEN** the card elevates slightly with an increased shadow and the border color changes to the primary blue
