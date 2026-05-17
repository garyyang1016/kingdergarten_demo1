## ADDED Requirements

### Requirement: EducationalOrganization schema

The page SHALL include JSON-LD structured data for `EducationalOrganization` in the HTML head. The schema MUST include the school name (快樂陽光幼兒園), description, address, telephone, email, URL, and age range served (2-6 years).

#### Scenario: Google search displays rich result for kindergarten

- **WHEN** Google's crawler processes the page
- **THEN** the `<script type="application/ld+json">` block in the head contains a valid `EducationalOrganization` schema with name, description, address, contactPoint, url, and knowsAbout properties

### Requirement: LocalBusiness schema

The page SHALL include JSON-LD structured data for `LocalBusiness` (sub-type: `ChildCare` or `Preschool`) in the HTML head. The schema MUST include opening hours, price range, and geographic coordinates (lat/lng for the Taipei address).

#### Scenario: Google Maps associates page with business listing

- **WHEN** Google's local search processes the page
- **THEN** the JSON-LD block contains a valid `LocalBusiness` schema with `@type: "ChildCare"`, openingHoursSpecification, address, and geo coordinates

### Requirement: Valid JSON-LD syntax

All structured data SHALL be valid JSON-LD that passes Google's Rich Results Test without errors. No trailing commas, all required fields present per Schema.org specification.

#### Scenario: Rich Results Test passes

- **WHEN** the page HTML is submitted to Google's Rich Results Test tool
- **THEN** the tool reports zero errors and detects both `EducationalOrganization` and `LocalBusiness` schemas
