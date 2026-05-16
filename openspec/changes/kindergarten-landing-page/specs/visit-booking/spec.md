## ADDED Requirements

### Requirement: Visit Booking Form

The page SHALL include a 預約參觀 (Visit Reservation) section with a contact form for parents to schedule a kindergarten visit. The form MUST collect parent name, phone number, email, preferred visit date, child's age, and an optional message.

#### Scenario: Form renders with all fields

- **WHEN** the user scrolls to the visit booking section
- **THEN** the section displays a heading "預約參觀", a brief invitation text, and a form with fields: 家長姓名 (text input), 聯絡電話 (tel input), 電子郵件 (email input), 希望參觀日期 (date input), 幼兒年齡 (select: 2-6歲), and 留言 (textarea, optional)

#### Scenario: Form layout adapts to screen size

- **WHEN** the page is viewed on a viewport wider than 768px
- **THEN** the form displays in a two-column layout with the section introduction on the left and form fields on the right
- **WHEN** the page is viewed below 768px
- **THEN** the form displays in a single-column stacked layout

### Requirement: Form Client-Side Validation

The visit booking form SHALL validate all required fields on submission and display inline error messages for invalid inputs.

#### Scenario: Required fields show errors when empty

- **WHEN** a user submits the form with empty required fields (name, phone, email, date, child age)
- **THEN** each empty required field displays a red error message below it saying "此欄位為必填"

#### Scenario: Email validation

- **WHEN** a user enters an invalid email format (e.g., "notanemail")
- **THEN** the email field displays "請輸入有效的電子郵件地址"

#### Scenario: Phone validation

- **WHEN** a user enters a phone number shorter than 8 digits
- **THEN** the phone field displays "請輸入有效的電話號碼"

#### Scenario: Date validation

- **WHEN** a user selects a date in the past
- **THEN** the date field displays "請選擇未來的日期"

### Requirement: Form Submission Feedback

The form SHALL provide visual feedback during and after submission, even though no backend API call is made in the initial version.

#### Scenario: Submit button shows loading state

- **WHEN** a user clicks the submit button with all valid fields filled
- **THEN** the button displays a loading spinner and becomes disabled for 1.5 seconds to simulate submission

#### Scenario: Success message displays after submission

- **WHEN** the simulated submission completes
- **THEN** the form is replaced by a success message: "感謝您的預約！我們將盡快與您聯繫確認參觀時間。" with a yellow checkmark icon

### Requirement: CTA Buttons to Booking Section

All call-to-action buttons across the landing page (hero banner, navigation, inline CTAs) SHALL link to the visit booking section via smooth scroll.

#### Scenario: Any CTA navigates to booking

- **WHEN** a user clicks any CTA button labeled "預約參觀" or "立即預約"
- **THEN** the page smoothly scrolls to the visit booking section header
