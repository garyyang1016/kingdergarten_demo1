## ADDED Requirements

### Requirement: Teaching Philosophy Section

The page SHALL include a 教學理念 (Teaching Philosophy) section that communicates the kindergarten's educational values and approach. The section MUST use warm, approachable language with supporting decorative elements.

#### Scenario: Section displays core values

- **WHEN** the user scrolls to the teaching philosophy section
- **THEN** the section displays a heading "教學理念", a brief introductory paragraph, and 3-4 value cards (e.g., 愛與關懷, 探索學習, 多元發展, 品格教育) each with an icon, title, and description

#### Scenario: Value cards use light blue background

- **WHEN** the value cards render
- **THEN** each card has a light blue background with the primary blue icon and text

### Requirement: Course Introduction Section

The page SHALL include a 課程介紹 (Course Introduction) section that outlines the kindergarten's curriculum areas and daily activity structure.

#### Scenario: Section displays curriculum areas

- **WHEN** the user scrolls to the course introduction section
- **THEN** the section displays a heading "課程介紹", a brief overview, and curriculum cards covering areas such as 語言發展 (Language Development), 數學邏輯 (Math & Logic), 藝術創作 (Art & Creativity), 體能活動 (Physical Activities), and 音樂律動 (Music & Movement)

#### Scenario: Each curriculum card shows icon and description

- **WHEN** a curriculum card renders
- **THEN** it displays a representative icon, the area name, and a short description of the activities

### Requirement: Future Development Section

The page SHALL include a 未來發展 (Future Development) section that describes the kindergarten's growth plans and long-term vision for children's development.

#### Scenario: Section displays vision content

- **WHEN** the user scrolls to the future development section
- **THEN** the section displays a heading "未來發展", a vision statement, and a timeline or milestone layout showing 3-4 planned initiatives

#### Scenario: Timeline uses alternating layout on desktop

- **WHEN** the page is viewed on a viewport wider than 768px
- **THEN** the milestones alternate left and right along a vertical timeline with yellow accent dots

#### Scenario: Timeline stacks vertically on mobile

- **WHEN** the page is viewed on a viewport narrower than 768px
- **THEN** the milestones stack in a single column with the timeline line on the left
