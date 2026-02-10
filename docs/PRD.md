# Product Requirements Document (PRD)
## Home & Life Maintenance Manager

**Version:** 1.0 (MVP)
**Last Updated:** February 10, 2026
**Status:** Final for Development

---

## 1. Executive Summary

### 1.1 Product Vision
A personal facilities management system that helps homeowners proactively maintain their home, vehicles, and critical life administrative tasks through intelligent scheduling, reminders, and tracking—preventing costly repairs and missed opportunities.

### 1.2 Problem Statement
Homeowners lack a centralized system to track recurring maintenance tasks, leading to:
- Missed critical maintenance resulting in expensive emergency repairs
- Forgotten administrative deadlines (insurance reviews, credit checks, tax deadlines)
- Uncertainty about what maintenance is actually necessary vs. optional
- No historical record of work completed or costs paid

### 1.3 Target User (MVP)
- **Primary:** Homeowners of detached single-family homes in suburban areas (US only)
- **Secondary:** Multi-vehicle households
- **Exclusions (post-MVP):** Renters, condo owners with extensive HOA maintenance, international users

### 1.4 Success Metrics
- User completes at least 3 tasks per month
- 70%+ of urgent/important tasks completed within recommended timeframe
- Users maintain 6+ month active engagement
- Average of 80%+ tasks marked as applicable (good filtering/personalization)

---

## 2. Core Features (MVP)

### 2.1 Feature Overview
1. **Onboarding & Home Profile Setup**
2. **Task Dashboard with Timeline View**
3. **Task Management (Complete, Snooze, Mark N/A)**
4. **Maintenance History & Cost Tracking**
5. **Maintenance Persona Selection**
6. **Multi-Vehicle Support**

### 2.2 Detailed Feature Specifications

---

#### **Feature 2.2.1: Onboarding & Home Profile Setup**

**Purpose:** Collect essential information to personalize task recommendations.

**User Flow:**
1. User creates account (email/password)
2. **Address Input:**
   - User enters home address
   - System attempts to fetch property details via Zillow/public records API
   - System pre-populates: home value, year built, sq footage, lot size
   - User confirms or manually corrects
3. **Home Features Selection:**
   - Checklist of common features (checkboxes):
     - Pool (Y/N)
     - Fireplace (Y/N)
     - Septic system vs. municipal sewer
     - Well water vs. municipal water
     - Central AC (Y/N)
     - Deck/patio (Y/N)
     - Garage (attached/detached/none)
     - Sprinkler system (Y/N)
     - Fence (Y/N)
     - Number of stories (1, 2, 3+)
4. **Vehicle Setup:**
   - "How many vehicles do you own?" (0-10)
   - For each vehicle: Year, Make, Model, Current Mileage
5. **Maintenance Persona Selection:**
   - User selects one:
     - **Money Saver:** "Only essential maintenance to prevent major failures"
     - **Balanced:** "Standard preventive maintenance schedule"
     - **Value Maximizer:** "Proactive maintenance to increase home value"
   - Each persona shown with brief description of what it prioritizes
6. **Review & Confirm:**
   - Summary screen showing profile
   - "You'll have [X] active tasks to start. You can hide tasks that don't apply anytime."

**Technical Requirements:**
- Integration with property data API (Zillow API or Attom Data or similar)
- Fallback to manual entry if API fails
- Store profile data in user database
- Use profile to filter master task list

**UI/UX Guidelines:**
- Simple, linear flow (no branching)
- Progress indicator (Step 1 of 6)
- Use familiar UI patterns: checkboxes, dropdowns, text inputs
- Mobile-responsive design
- Clear "Skip" options for optional fields

---

#### **Feature 2.2.2: Task Dashboard with Timeline View**

**Purpose:** Present users with actionable maintenance tasks organized by urgency and timing.

**Primary View - Timeline Dashboard:**

**Layout Sections:**
1. **Overdue Tasks** (red highlight)
   - Tasks past their recommended completion date
   - Sorted by priority (Urgent → Important → Nice to Have → Optional)

2. **Upcoming This Week** (yellow/orange highlight)
   - Tasks due within next 7 days
   - Sorted by due date, then priority

3. **Upcoming This Month**
   - Tasks due within next 30 days
   - Sorted by due date

4. **This Season** (collapsible)
   - All tasks scheduled for current season
   - Grouped by category (Exterior, Interior, Systems, etc.)

5. **Future** (collapsible)
   - Tasks >30 days out
   - Preview of next 3 months

**Task Card Display:**
Each task card shows:
- Task name (e.g., "Clean gutters and downspouts")
- Category icon (Exterior, Systems, Vehicle, Financial, etc.)
- Priority badge (Urgent/Important/Nice to Have/Optional)
- Due date or seasonal window
- Risk if skipped (expandable detail)
- Estimated time to complete (if available)
- Estimated cost range (if professional service typically needed)
- Action buttons: "Mark Complete" | "Snooze" | "Not Applicable"

**Filter/Sort Options:**
- Filter by category (Exterior, Interior, Systems, Appliances, Vehicle, Financial)
- Filter by priority
- Filter by vehicle (if multi-vehicle household)
- Sort by: Due Date, Priority, Category

**Technical Requirements:**
- Calculate due dates based on:
  - Task frequency (monthly, quarterly, seasonal, annual, multi-year)
  - Maintenance persona (may adjust frequency)
  - Last completion date (from history)
  - Seasonal constraints
- Real-time urgency calculation (escalate if snoozed multiple times)
- Responsive grid/list layout

**UI/UX Guidelines:**
- Default view: Timeline sorted by urgency
- Use color coding: Red (overdue), Orange (this week), Yellow (this month), Green (future)
- Mobile: Stack cards vertically; Desktop: Grid layout
- Sticky header with filter controls
- Empty states: "No overdue tasks! 🎉" with encouragement

---

#### **Feature 2.2.3: Task Management Actions**

**Purpose:** Allow users to act on tasks efficiently.

**Action: Mark Complete**

**Flow:**
1. User clicks "Mark Complete" on task card
2. Modal appears with fields:
   - **Completion date** (defaults to today, can backdate)
   - **Who did the work?** (dropdown)
     - Me
     - Spouse/Partner
     - Professional (text field for company name)
     - Other (text field)
   - **Cost paid** (optional, currency input)
   - **Notes** (optional, free text - e.g., "Found small leak, repaired")
3. User saves
4. Task moves to History
5. Next occurrence is automatically scheduled based on frequency

**Action: Snooze**

**Flow:**
1. User clicks "Snooze"
2. Dropdown options:
   - Remind me in 1 week
   - Remind me in 2 weeks
   - Remind me in 1 month
   - Remind me in 3 months
   - Custom date picker
3. User selects
4. Task is hidden from dashboard until snooze expires
5. **Urgency escalation:** If same task snoozed 3+ times, priority increases one level (Nice to Have → Important, etc.)

**Action: Mark Not Applicable / Indefinite Snooze**

**Flow:**
1. User clicks "Not Applicable" or "Hide Task"
2. Modal asks: "Why doesn't this apply to you?"
   - Don't have this feature (e.g., no pool, no fireplace)
   - Someone else handles this (e.g., HOA, property manager)
   - Not relevant to my situation
   - Will address during future renovation
   - Other (free text)
3. User selects reason
4. Task moves to "Hidden Tasks" section (accessible via Settings)
5. Task never reappears unless user manually reactivates

**Reactivate Hidden Task:**
- Settings → Hidden Tasks → List of all N/A tasks
- User can click "Reactivate" to bring task back to active dashboard

**Technical Requirements:**
- Store completion history with all metadata (date, person, cost, notes)
- Calculate next due date based on task frequency
- Track snooze count per task to trigger urgency escalation
- Store reason for N/A tasks for analytics/personalization

**UI/UX Guidelines:**
- Quick actions visible on hover (desktop) or swipe (mobile)
- Confirmation before marking complete on urgent tasks
- Clear visual feedback when action taken (animation, toast notification)
- Undo option for accidental actions (5-second window)

---

#### **Feature 2.2.4: Maintenance History & Cost Tracking**

**Purpose:** Provide users with a searchable record of all completed maintenance.

**History View:**

**Layout:**
- Chronological list of completed tasks (most recent first)
- Filter by:
  - Date range
  - Category
  - Who performed work
  - Cost range
  - Vehicle (if applicable)
- Search bar (free text search across task names and notes)

**History Entry Display:**
Each entry shows:
- Task name
- Completion date
- Who did the work
- Cost paid (if entered)
- Notes/details
- Link to task definition (to see why it's important)

**Summary/Analytics (Simple MVP version):**
- **Total spent this year** (sum of all costs)
- **Total spent by category** (pie chart or simple bar chart)
- **Most frequent service providers** (if tracking professional work)
- **Upcoming estimated costs** (based on upcoming tasks with typical cost ranges)

**Export:**
- Export history to CSV for external record-keeping or tax purposes
- Export filtered results

**Technical Requirements:**
- Database table for completed tasks with fields: task_id, completion_date, user_id, vehicle_id (if applicable), performed_by, cost, notes
- Aggregation queries for summary statistics
- CSV export functionality

**UI/UX Guidelines:**
- Clean, scannable list layout
- Use tables on desktop, cards on mobile
- Clear typography hierarchy
- Print-friendly view option
- Empty state: "No history yet. Complete your first task to start tracking!"

---

#### **Feature 2.2.5: Maintenance Persona Selection**

**Purpose:** Tailor task frequency and emphasis based on user's maintenance philosophy.

**Three Personas:**

**1. Money Saver**
- **Philosophy:** "Only do what's necessary to prevent major failures"
- **Effect on tasks:**
  - All "Urgent" and "Important" tasks shown at standard frequency
  - "Nice to Have" tasks: frequency reduced by 50% or marked as optional
  - "Optional" tasks: hidden by default
  - Risk descriptions emphasized to justify costs

**2. Balanced (Default)**
- **Philosophy:** "Standard preventive maintenance schedule"
- **Effect on tasks:**
  - All tasks shown at standard recommended frequency
  - Balanced view of risks and benefits

**3. Value Maximizer**
- **Philosophy:** "Proactive maintenance to maximize home value and longevity"
- **Effect on tasks:**
  - All tasks shown, including optional
  - "Nice to Have" tasks elevated in priority display
  - Frequency may be slightly increased (e.g., annual tasks → every 10 months)
  - Additional recommendations for aesthetic improvements

**User Can Change Persona:**
- Settings → Maintenance Philosophy → Select new persona
- Warning: "Changing your persona will adjust task schedules. Current snoozes will be preserved."

**Technical Requirements:**
- Store persona selection in user profile
- Apply persona rules when calculating task due dates and display priority
- Persona override logic: user manual snoozes/completions take precedence

**UI/UX Guidelines:**
- Clear persona descriptions during onboarding
- Visual icons for each persona (piggy bank, balance scale, trophy)
- Easy to change in settings
- No judgment in naming—neutral, aspirational language

---

#### **Feature 2.2.6: Multi-Vehicle Support**

**Purpose:** Track maintenance for multiple vehicles independently.

**Vehicle Management:**

**Add Vehicle:**
- Settings → Vehicles → Add Vehicle
- Enter: Year, Make, Model, Current Mileage, Nickname (optional)
- System generates vehicle-specific tasks based on:
  - Mileage-based intervals (oil change, tire rotation)
  - Time-based intervals (annual inspection)
  - Standard manufacturer recommendations

**Vehicle Task Display:**
- Dashboard can filter to show tasks for specific vehicle
- Vehicle tasks tagged with vehicle nickname/identifier
- Mileage-dependent tasks show "Due at [X] miles or [Date]"

**Mileage Tracking:**
- User can update current mileage manually
- Reminder prompt to update mileage quarterly
- Tasks recalculate based on updated mileage

**Vehicle History:**
- Each completed vehicle task linked to specific vehicle
- History filterable by vehicle
- Total maintenance cost per vehicle tracked

**Remove Vehicle:**
- Settings → Vehicles → Remove
- Confirmation: "This will hide all tasks for this vehicle. History will be preserved."
- Tasks moved to "Hidden Tasks"

**Technical Requirements:**
- Vehicle table: vehicle_id, user_id, year, make, model, current_mileage, nickname, date_added
- Task assignment to specific vehicle_id
- Mileage-based due date calculation logic
- Cascade hide on vehicle removal

**UI/UX Guidelines:**
- Vehicle selector in dashboard filter bar
- Color-coded tags per vehicle (optional, if >2 vehicles)
- Clear "All Vehicles" default view
- Mileage input with validation (must be >= previous mileage)

---

## 3. Task Data Structure

### 3.1 Master Task List Schema

Each task in the master list contains:

```javascript
{
  task_id: "uuid",
  task_name: "string",
  category: "enum [Exterior, Interior, Systems, Appliances, Seasonal, Vehicle-Maintenance, Vehicle-Admin, Financial]",
  subcategory: "string", // e.g., "Roof & Gutters", "HVAC", "Plumbing"
  description: "long text", // detailed what/why
  frequency: {
    type: "enum [monthly, quarterly, seasonal, annual, multi-year, mileage-based]",
    interval: "number", // e.g., 3 for quarterly, 2 for every 2 years
    season: "enum [spring, summer, fall, winter]", // if seasonal
    mileage_interval: "number" // if mileage-based, e.g., 5000 miles
  },
  priority_base: "enum [urgent, important, nice-to-have, optional]",
  risk_description: "string", // what happens if you don't do this
  risk_financial_range: {
    min: "number",
    max: "number"
  }, // estimated cost of failure
  estimated_time: "string", // e.g., "30 minutes", "2 hours"
  estimated_cost_diy: {
    min: "number",
    max: "number"
  } || null,
  estimated_cost_professional: {
    min: "number",
    max: "number"
  } || null,
  dependencies: ["array of task_ids"], // related tasks
  applicability_filters: {
    requires_feature: ["array"], // [pool, fireplace, septic, etc.]
    vehicle_only: "boolean",
    home_only: "boolean"
  },
  persona_adjustments: {
    money_saver: {
      frequency_multiplier: "float",
      priority_override: "enum or null"
    },
    balanced: {
      frequency_multiplier: 1.0,
      priority_override: null
    },
    value_maximizer: {
      frequency_multiplier: "float",
      priority_override: "enum or null"
    }
  }
}
```

### 3.2 User-Specific Task Instance Schema

When a task is assigned to a user, create instance:

```javascript
{
  instance_id: "uuid",
  user_id: "foreign key",
  task_id: "foreign key", // references master task
  vehicle_id: "foreign key or null", // if vehicle-specific
  status: "enum [active, snoozed, completed, hidden]",
  due_date: "date",
  priority_current: "enum [urgent, important, nice-to-have, optional]", // can escalate
  snooze_count: "integer",
  snooze_until: "date or null",
  hidden_reason: "string or null",
  last_completed_date: "date or null",
  next_due_date: "date or null",
  created_at: "timestamp",
  updated_at: "timestamp"
}
```

### 3.3 Completion History Schema

```javascript
{
  history_id: "uuid",
  user_id: "foreign key",
  task_id: "foreign key",
  vehicle_id: "foreign key or null",
  completed_date: "date",
  performed_by: "string",
  cost: "decimal or null",
  notes: "text or null",
  created_at: "timestamp"
}
```

---

## 4. User Interface Design Guidelines

### 4.1 Design Principles
- **Simplicity First:** Minimize cognitive load. Use conventional UI patterns.
- **Mobile-First:** Design for mobile, enhance for desktop.
- **Vanilla/Standard Components:** Use native HTML inputs, standard Material UI components. Avoid custom widgets initially.
- **Accessibility:** WCAG 2.1 AA compliance. Keyboard navigation, screen reader support.
- **Performance:** Lazy load task lists. Paginate history. Fast initial load.

### 4.2 Key Screens

**Screen 1: Dashboard (Home)**
- Header: App title, user menu, settings icon
- Filter bar: Category dropdown, Priority dropdown, Vehicle selector
- Task list: Cards or rows
- Footer navigation (mobile): Dashboard, History, Settings

**Screen 2: Task Detail Modal**
- Expanded task info: description, risk, cost estimates
- Action buttons: Complete, Snooze, Not Applicable
- Related tasks (dependencies)
- Close/back button

**Screen 3: Complete Task Modal**
- Form fields: Date, Performed by, Cost, Notes
- Save and Cancel buttons
- Confirmation message on save

**Screen 4: History**
- Search bar
- Filter controls
- List of completed tasks
- Summary cards at top (total spent, etc.)

**Screen 5: Settings**
- Profile section: Name, email, address
- Home Features: Edit checklist
- Vehicles: List with add/remove
- Maintenance Persona: Radio buttons
- Hidden Tasks: List with reactivate option
- Account: Logout, delete account

**Screen 6: Onboarding Flow**
- Multi-step form with progress indicator
- Each step on separate screen or sections
- Clear Next/Back navigation

### 4.3 Visual Design
- **Color Palette:**
  - Primary: Blue (#2563eb) for actions
  - Success: Green (#10b981) for completed
  - Warning: Yellow/Orange (#f59e0b) for upcoming
  - Danger: Red (#ef4444) for overdue/urgent
  - Neutral: Gray scale for backgrounds and text

- **Typography:**
  - System fonts (San Francisco for iOS, Roboto for Android, Segoe UI for Windows)
  - Heading hierarchy: H1 (24px), H2 (20px), H3 (18px), Body (16px), Small (14px)

- **Spacing:**
  - Use 8px grid system (8, 16, 24, 32, 40px)
  - Consistent padding/margins across components

---

## 5. Technical Architecture

### 5.1 Technology Stack

**Frontend:**
- **Framework:** React.js (Vite for fast builds)
- **UI Library:** Material-UI (MUI) v5
- **State Management:** React Context API
- **Routing:** React Router v6
- **Forms:** React Hook Form
- **Date Handling:** date-fns
- **HTTP Client:** Axios

**Backend:**
- **Framework:** Node.js with Express.js
- **Database:** PostgreSQL 14+
- **ORM:** Prisma
- **Authentication:** JWT-based auth (bcrypt for password hashing)
- **Validation:** Joi or Zod
- **CORS:** cors middleware

**APIs/Integrations:**
- **Property Data:** Zillow API (primary), Attom Data Solutions API (fallback)
  - Manual entry fallback if API unavailable

**Deployment:**
- **Frontend:** Vercel or Netlify
- **Backend:** Railway or Render
- **Database:** Railway PostgreSQL or Supabase
- **Environment:** .env files for config

**Why These Choices:**
- Widely documented, large community support
- AI coding assistants have extensive training on these stacks
- Minimal custom configuration needed
- Free tier available for all services during development

### 5.2 Database Schema

**Tables:**

**1. users**
```sql
CREATE TABLE users (
  user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**2. user_profiles**
```sql
CREATE TABLE user_profiles (
  profile_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  address TEXT,
  home_value DECIMAL(12, 2),
  year_built INTEGER,
  sq_footage INTEGER,
  lot_size INTEGER,
  maintenance_persona VARCHAR(50) DEFAULT 'balanced',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**3. home_features**
```sql
CREATE TABLE home_features (
  feature_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  has_pool BOOLEAN DEFAULT FALSE,
  has_fireplace BOOLEAN DEFAULT FALSE,
  has_septic BOOLEAN DEFAULT FALSE,
  has_well BOOLEAN DEFAULT FALSE,
  has_ac BOOLEAN DEFAULT TRUE,
  has_deck BOOLEAN DEFAULT FALSE,
  garage_type VARCHAR(50), -- 'attached', 'detached', 'none'
  has_sprinklers BOOLEAN DEFAULT FALSE,
  has_fence BOOLEAN DEFAULT FALSE,
  num_stories INTEGER DEFAULT 1
);
```

**4. vehicles**
```sql
CREATE TABLE vehicles (
  vehicle_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  year INTEGER NOT NULL,
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  current_mileage INTEGER NOT NULL,
  nickname VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW()
);
```

**5. master_tasks**
```sql
CREATE TABLE master_tasks (
  task_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  subcategory VARCHAR(100),
  description TEXT,
  frequency_type VARCHAR(50), -- 'monthly', 'quarterly', 'seasonal', 'annual', 'multi-year', 'mileage-based'
  frequency_interval INTEGER,
  season VARCHAR(20), -- 'spring', 'summer', 'fall', 'winter'
  mileage_interval INTEGER,
  priority_base VARCHAR(50), -- 'urgent', 'important', 'nice-to-have', 'optional'
  risk_description TEXT,
  risk_financial_min DECIMAL(10, 2),
  risk_financial_max DECIMAL(10, 2),
  estimated_time VARCHAR(50),
  cost_diy_min DECIMAL(10, 2),
  cost_diy_max DECIMAL(10, 2),
  cost_pro_min DECIMAL(10, 2),
  cost_pro_max DECIMAL(10, 2),
  requires_features JSONB, -- array of required features
  persona_adjustments JSONB -- object with persona-specific adjustments
);
```

**6. user_task_instances**
```sql
CREATE TABLE user_task_instances (
  instance_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  task_id UUID REFERENCES master_tasks(task_id),
  vehicle_id UUID REFERENCES vehicles(vehicle_id) ON DELETE SET NULL,
  status VARCHAR(50) DEFAULT 'active', -- 'active', 'snoozed', 'completed', 'hidden'
  due_date DATE,
  priority_current VARCHAR(50), -- can escalate from priority_base
  snooze_count INTEGER DEFAULT 0,
  snooze_until DATE,
  hidden_reason TEXT,
  last_completed_date DATE,
  next_due_date DATE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

**7. task_history**
```sql
CREATE TABLE task_history (
  history_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(user_id) ON DELETE CASCADE,
  task_id UUID REFERENCES master_tasks(task_id),
  vehicle_id UUID REFERENCES vehicles(vehicle_id) ON DELETE SET NULL,
  completed_date DATE NOT NULL,
  performed_by VARCHAR(255),
  cost DECIMAL(10, 2),
  notes TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);
```

**8. task_dependencies** (junction table)
```sql
CREATE TABLE task_dependencies (
  dependency_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id UUID REFERENCES master_tasks(task_id) ON DELETE CASCADE,
  depends_on_task_id UUID REFERENCES master_tasks(task_id) ON DELETE CASCADE
);
```

### 5.3 API Endpoints

**Authentication:**
```
POST   /api/auth/register     - Create new user account
POST   /api/auth/login        - Login and receive JWT token
POST   /api/auth/logout       - Logout (invalidate token)
GET    /api/auth/me           - Get current user info
```

**User Profile:**
```
GET    /api/profile           - Get user profile and home features
PUT    /api/profile           - Update user profile
PUT    /api/profile/home-features  - Update home features
PUT    /api/profile/persona   - Update maintenance persona
```

**Vehicles:**
```
GET    /api/vehicles          - Get all user vehicles
POST   /api/vehicles          - Add new vehicle
PUT    /api/vehicles/:id      - Update vehicle (mileage, etc.)
DELETE /api/vehicles/:id      - Remove vehicle
```

**Tasks:**
```
GET    /api/tasks             - Get filtered/sorted user task instances
  Query params: ?category=exterior&priority=urgent&vehicle_id=123&status=active

GET    /api/tasks/:instance_id  - Get single task detail

POST   /api/tasks/:instance_id/complete  - Mark complete, create history entry
  Body: { completed_date, performed_by, cost, notes }

POST   /api/tasks/:instance_id/snooze    - Snooze task
  Body: { snooze_until }

POST   /api/tasks/:instance_id/hide      - Mark not applicable
  Body: { hidden_reason }

POST   /api/tasks/:instance_id/reactivate  - Reactivate hidden task
```

**History:**
```
GET    /api/history           - Get completed tasks
  Query params: ?start_date=2024-01-01&end_date=2024-12-31&category=vehicle

GET    /api/history/summary   - Get aggregated stats (total spent, by category, etc.)

GET    /api/history/export    - Export to CSV
  Query params: same as /history for filtering
```

**Setup/Initialization:**
```
POST   /api/setup/initialize-tasks  - Create user_task_instances after onboarding
  Body: { user_id }
```

**Property Data:**
```
POST   /api/property/lookup   - Lookup property data by address
  Body: { address }
  Returns: { home_value, year_built, sq_footage, lot_size }
```

### 5.4 Business Logic

**Task Initialization:**
When user completes onboarding:
1. Query `master_tasks` table
2. Filter tasks based on:
   - `home_features` (e.g., no pool = exclude pool tasks)
   - `vehicles` count (generate vehicle tasks per vehicle)
   - `maintenance_persona` (hide optional tasks for Money Saver)
3. Create `user_task_instance` for each applicable task
4. Calculate initial `due_date`:
   - Seasonal tasks: next occurrence of season
   - Annual tasks: current date + 1 year
   - Monthly/quarterly: current date + interval
   - Mileage-based: estimate based on current mileage + average 12K miles/year
5. Set `priority_current` = `priority_base` (adjusted by persona if applicable)

**Due Date Calculation:**
- **Time-based tasks:** `last_completed_date + frequency_interval = next_due_date`
- **Seasonal tasks:** Calculate next occurrence of season (e.g., Fall 2026 if in Spring 2026)
- **Mileage-based:**
  - Calculate: `current_mileage + mileage_interval = due_at_mileage`
  - Estimate date: assume 12,000 miles/year average → months until due
  - Show both: "Due at 45,000 miles (est. Aug 2026)"
- **If no completion history:** Use `created_at + offset` as first due date

**Urgency Escalation:**
- On each snooze action, increment `snooze_count`
- If `snooze_count >= 3`:
  - Increase `priority_current` one level:
    - optional → nice-to-have
    - nice-to-have → important
    - important → urgent
    - urgent → stays urgent (flag for special attention)

**Dashboard Sorting Algorithm:**
1. Primary sort: **Status/Urgency**
   - Overdue (past due_date)
   - Upcoming this week (due within 7 days)
   - Upcoming this month (due within 30 days)
   - Future (>30 days)
2. Secondary sort: **Priority**
   - urgent > important > nice-to-have > optional
3. Tertiary sort: **Due date** (ascending)

**Persona Impact on Tasks:**

Money Saver:
- Optional tasks: hidden by default
- Nice to Have tasks: frequency × 1.5 (less frequent)
- Important/Urgent: no change

Balanced:
- All tasks: standard frequency
- No adjustments

Value Maximizer:
- Optional tasks: shown
- Nice to Have tasks: frequency × 0.8 (more frequent)
- Important/Urgent: frequency × 0.9 (slightly more frequent)

---

## 6. Implementation Phases

### Phase 1: Setup & Infrastructure (Week 1)
- [ ] Initialize React app (Vite)
- [ ] Set up Express backend
- [ ] Configure PostgreSQL database
- [ ] Set up Prisma ORM and create schema
- [ ] Implement JWT authentication (register, login, logout)
- [ ] Create users and user_profiles tables
- [ ] Deploy to staging (Vercel + Railway)

### Phase 2: Onboarding Flow (Week 2)
- [ ] Build onboarding UI (multi-step form)
- [ ] Integrate property data API (Zillow/Attom)
- [ ] Implement home features selection
- [ ] Create vehicle setup flow
- [ ] Build persona selection screen
- [ ] Create home_features and vehicles tables
- [ ] Implement task initialization logic

### Phase 3: Core Task Management (Week 3-4)
- [ ] Build dashboard UI with timeline sections
- [ ] Implement task card component
- [ ] Create filter/sort controls
- [ ] Build task detail modal
- [ ] Implement complete task workflow
- [ ] Implement snooze task workflow
- [ ] Implement hide/not applicable workflow
- [ ] Create user_task_instances table
- [ ] Implement due date calculation logic
- [ ] Add urgency escalation feature

### Phase 4: History & Tracking (Week 5)
- [ ] Build history view UI
- [ ] Implement search and filters
- [ ] Create summary/analytics cards
- [ ] Add CSV export functionality
- [ ] Create task_history table
- [ ] Build cost tracking displays

### Phase 5: Settings & Vehicle Management (Week 6)
- [ ] Build settings screen
- [ ] Implement profile editing
- [ ] Add vehicle add/edit/remove flows
- [ ] Create hidden tasks view
- [ ] Implement reactivate task feature
- [ ] Add persona switching

### Phase 6: Polish & Testing (Week 7)
- [ ] Responsive design refinements
- [ ] Error handling and validation
- [ ] Loading states and empty states
- [ ] Performance optimization (lazy loading, pagination)
- [ ] User testing and feedback
- [ ] Bug fixes
- [ ] Documentation

### Phase 7: Data Population & Launch (Week 8)
- [ ] Populate master_tasks table with all 142 tasks
- [ ] Test task initialization for various profiles
- [ ] Production deployment
- [ ] Create basic user documentation
- [ ] Initial user cohort launch

---

## 7. Complete Master Task List (142 Tasks)

### HOME - EXTERIOR

**Roof & Gutters**
1. Clean gutters and downspouts | Frequency: Spring & Fall (2x/year) | Priority: Important | Risk: Water damage to foundation ($10K-50K), roof damage, basement flooding, landscape erosion
2. Inspect roof for damage/missing shingles | Frequency: Spring & Fall | Priority: Important | Risk: Leaks leading to interior damage, mold, structural issues ($5K-100K+)
3. Check/clear roof vents and chimney cap | Frequency: Fall | Priority: Nice to Have | Risk: Animal entry, reduced ventilation, fire hazard
4. Inspect flashing around chimneys/vents | Frequency: Annual (Spring) | Priority: Important | Risk: Water intrusion, rot, expensive leak repairs ($2K-15K)
5. Professional roof inspection | Frequency: Every 3-5 years | Priority: Nice to Have | Risk: Undetected damage shortening roof lifespan (early $15K-30K replacement)

**Foundation & Drainage**
6. Inspect foundation for cracks | Frequency: Spring & Fall | Priority: Important | Risk: Structural failure, water intrusion, major repairs ($10K-50K+)
7. Check grading/slope away from house | Frequency: Spring | Priority: Important | Risk: Foundation damage, basement flooding, mold
8. Test sump pump (if applicable) | Frequency: Spring & before heavy rain season | Priority: Urgent | Risk: Basement flooding during storms ($10K-50K damage)
9. Clean window wells | Frequency: Spring & Fall | Priority: Nice to Have | Risk: Water entry, insect infestation, window damage

**Exterior Surfaces**
10. Power wash siding/deck | Frequency: Annual (Spring) | Priority: Nice to Have | Risk: Premature deterioration, mold/mildew growth, curb appeal loss
11. Inspect/repair caulking around windows/doors | Frequency: Annual (Fall) | Priority: Important | Risk: Air leaks (higher energy bills), water damage, drafts
12. Paint/stain deck or fence | Frequency: Every 2-4 years | Priority: Nice to Have | Risk: Wood rot requiring full replacement ($5K-20K vs $500-2K maintenance)
13. Seal driveway/walkways | Frequency: Every 2-3 years | Priority: Nice to Have | Risk: Cracking, early replacement needed ($3K-10K)
14. Inspect exterior lighting/outlets | Frequency: Spring | Priority: Nice to Have | Risk: Safety hazard, electrical issues

**Landscaping & Yard**
15. Trim trees/branches away from house | Frequency: Annual (Fall/Winter) | Priority: Important | Risk: Roof damage, gutter damage, pest access, storm damage ($2K-20K)
16. Aerate and overseed lawn | Frequency: Fall | Priority: Optional | Risk: Poor lawn health, increased watering costs
17. Mulch garden beds | Frequency: Spring | Priority: Optional | Risk: Weed growth, soil erosion, plant stress
18. Inspect/repair irrigation system | Frequency: Spring startup, Fall winterization | Priority: Nice to Have (if system exists) | Risk: Pipe bursts, water waste, dead landscaping
19. Clean outdoor furniture/grill | Frequency: Spring & Fall | Priority: Optional | Risk: Premature deterioration, rust

### HOME - INTERIOR

**General Interior**
20. Test smoke detectors | Frequency: Monthly | Priority: Urgent | Risk: Death/injury in fire, insurance claim denial
21. Replace smoke detector batteries | Frequency: Annual (Daylight Saving Time) | Priority: Urgent | Risk: Non-functional detectors, fire death risk
22. Test carbon monoxide detectors | Frequency: Monthly | Priority: Urgent | Risk: Death from CO poisoning
23. Check fire extinguisher pressure | Frequency: Monthly | Priority: Important | Risk: Cannot fight small fires, property loss, injury
24. Replace fire extinguishers | Frequency: Per expiration date (usually 5-15 years) | Priority: Important | Risk: Non-functional in emergency
25. Deep clean/vacuum dryer vent line | Frequency: Annual | Priority: Urgent | Risk: House fire ($50K-total loss), dryer inefficiency
26. Clean kitchen exhaust hood filter | Frequency: Monthly | Priority: Nice to Have | Risk: Fire hazard, poor air quality, grease buildup
27. Replace HVAC air filters | Frequency: Every 1-3 months (seasonal variation) | Priority: Important | Risk: System failure ($3K-8K), poor air quality, higher energy bills
28. Vacuum refrigerator coils | Frequency: Every 6 months | Priority: Nice to Have | Risk: Early compressor failure ($500-2K replacement)
29. Clean bathroom exhaust fans | Frequency: Every 6 months | Priority: Nice to Have | Risk: Mold growth, moisture damage, poor ventilation
30. Inspect window/door weatherstripping | Frequency: Fall | Priority: Nice to Have | Risk: Drafts, 10-20% higher heating costs
31. Flush water heater | Frequency: Annual | Priority: Important | Risk: Sediment buildup, reduced efficiency, early failure ($800-2K replacement)
32. Test GFCI outlets | Frequency: Monthly | Priority: Important | Risk: Electrocution hazard, no ground fault protection
33. Inspect attic for leaks/insulation | Frequency: Annual (Spring) | Priority: Important | Risk: Mold, energy loss, structural damage
34. Check for water leaks under sinks | Frequency: Quarterly | Priority: Important | Risk: Mold, water damage, cabinet rot

### HOME - SYSTEMS

**HVAC**
35. Schedule HVAC professional maintenance | Frequency: Annual (Spring for AC, Fall for heat) | Priority: Important | Risk: System failure during extreme weather, voided warranty, 20% higher energy costs, $3K-8K early replacement
36. Replace furnace filter | Frequency: Monthly (heating season) | Priority: Important | Risk: System damage, poor air quality, fire hazard
37. Clean AC condensate drain line | Frequency: Before cooling season (Spring) | Priority: Important | Risk: Water damage, AC shutdown, mold growth
38. Inspect ductwork for leaks | Frequency: Every 2-3 years | Priority: Nice to Have | Risk: 20-30% energy loss, uneven heating/cooling
39. Clean AC outdoor unit | Frequency: Spring | Priority: Nice to Have | Risk: Reduced efficiency, early compressor failure

**Plumbing**
40. Inspect for leaks under sinks/around toilets | Frequency: Quarterly | Priority: Important | Risk: Water damage, mold, structural rot, high water bills
41. Check water pressure | Frequency: Annual | Priority: Nice to Have | Risk: Pipe damage (if too high), poor performance (if too low)
42. Inspect washing machine hoses | Frequency: Annual | Priority: Important | Risk: Catastrophic flood ($10K-50K damage)
43. Replace washing machine hoses | Frequency: Every 5 years | Priority: Important | Risk: Sudden burst causing major flooding
44. Clean aerators on faucets | Frequency: Annual | Priority: Optional | Risk: Reduced water flow, mineral buildup
45. Inspect sewer line/septic system | Frequency: Every 3-5 years (sewer), Annual (septic) | Priority: Important | Risk: Backup into home ($5K-15K cleanup), system failure ($10K-30K replacement)
46. Pump septic tank (if applicable) | Frequency: Every 3-5 years | Priority: Urgent | Risk: System failure, environmental hazard, $20K-40K replacement
47. Test main water shutoff valve | Frequency: Annual | Priority: Important | Risk: Cannot stop catastrophic leak, valve seizure

**Electrical**
48. Inspect electrical panel for corrosion | Frequency: Annual | Priority: Important | Risk: Fire hazard, system failure, electrocution
49. Test AFCI/GFCI breakers | Frequency: Monthly | Priority: Important | Risk: Fire hazard, electrocution risk
50. Check for outlet/switch plate damage | Frequency: Quarterly | Priority: Nice to Have | Risk: Electrical shock, fire hazard
51. Inspect outdoor electrical boxes | Frequency: Spring | Priority: Nice to Have | Risk: Water damage, electrical failure, shock hazard
52. Schedule electrical inspection (older homes) | Frequency: Every 10 years or when issues arise | Priority: Important | Risk: Fire, code violations, insurance issues

**Water Heater**
53. Flush water heater tank | Frequency: Annual | Priority: Important | Risk: Sediment buildup, 30% efficiency loss, early failure ($800-2K)
54. Test temperature/pressure relief valve | Frequency: Annual | Priority: Important | Risk: Tank explosion, water damage
55. Check anode rod | Frequency: Every 3-5 years | Priority: Nice to Have | Risk: Early tank corrosion, shortened lifespan
56. Inspect for leaks/corrosion | Frequency: Quarterly | Priority: Important | Risk: Catastrophic failure, flooding

### HOME - APPLIANCES

**Kitchen**
57. Clean refrigerator coils | Frequency: Every 6 months | Priority: Nice to Have | Risk: 25% higher energy use, compressor failure ($500-2K)
58. Replace refrigerator water filter | Frequency: Every 6 months | Priority: Nice to Have | Risk: Poor water quality, contamination
59. Clean dishwasher filter | Frequency: Monthly | Priority: Nice to Have | Risk: Poor cleaning, odors, pump damage
60. Run dishwasher cleaner | Frequency: Monthly | Priority: Optional | Risk: Buildup, odors, reduced efficiency
61. Clean oven/range | Frequency: Quarterly | Priority: Optional | Risk: Fire hazard (grease buildup), poor performance
62. Check garbage disposal for issues | Frequency: Monthly | Priority: Nice to Have | Risk: Clogs, odors, motor failure

**Laundry**
63. Clean lint trap | Frequency: After every load | Priority: Urgent | Risk: House fire, dryer inefficiency
64. Deep clean dryer vent | Frequency: Annual | Priority: Urgent | Risk: House fire ($50K-total loss), 3x longer dry times
65. Clean washer door seal/gasket | Frequency: Monthly | Priority: Nice to Have | Risk: Mold, odors, leaks
66. Run washer cleaning cycle | Frequency: Monthly | Priority: Nice to Have | Risk: Mold, odors, poor cleaning
67. Inspect washer hoses | Frequency: Annual | Priority: Important | Risk: Catastrophic flood

**Other**
68. Replace vacuum filters/bags | Frequency: Per manufacturer (usually every 3-6 months) | Priority: Optional | Risk: Poor suction, motor damage
69. Service garage door opener | Frequency: Annual | Priority: Nice to Have | Risk: Door failure, safety hazard, being trapped

### HOME - SEASONAL/RECURRING

**Spring**
70. Switch to summer HVAC settings | Frequency: Annual (Spring) | Priority: Important | Risk: Inefficient operation, discomfort
71. Clean windows inside/out | Frequency: Spring & Fall | Priority: Optional | Risk: Reduced natural light, curb appeal
72. Inspect screens, repair holes | Frequency: Spring | Priority: Nice to Have | Risk: Insects entering home
73. Set up outdoor furniture | Frequency: Spring | Priority: Optional | Risk: None
74. Service lawn mower/equipment | Frequency: Spring | Priority: Nice to Have | Risk: Equipment failure, costly repairs
75. Plant seasonal flowers/garden | Frequency: Spring | Priority: Optional | Risk: None

**Fall**
76. Winterize outdoor faucets/sprinklers | Frequency: Fall (before first freeze) | Priority: Urgent | Risk: Burst pipes ($1K-10K damage)
77. Reverse ceiling fan direction | Frequency: Fall & Spring | Priority: Nice to Have | Risk: 10% higher heating costs
78. Check heating system before winter | Frequency: Fall | Priority: Important | Risk: System failure in extreme cold, carbon monoxide risk
79. Clean chimney/fireplace | Frequency: Annual (Fall) if used | Priority: Urgent | Risk: Chimney fire, carbon monoxide poisoning
80. Store outdoor furniture | Frequency: Fall | Priority: Optional | Risk: Weather damage, shortened lifespan
81. Rake leaves/clear yard debris | Frequency: Fall | Priority: Nice to Have | Risk: Lawn damage, pest harboring
82. Install storm windows (if applicable) | Frequency: Fall | Priority: Nice to Have | Risk: Heat loss, higher energy bills

**Winter**
83. Check for ice dams | Frequency: After snowfall | Priority: Important | Risk: Roof damage, interior leaks ($2K-20K)
84. Keep sidewalks/driveway clear | Frequency: After snow/ice | Priority: Important | Risk: Liability (injury lawsuits), fines
85. Monitor pipes in unheated areas | Frequency: During cold snaps | Priority: Urgent | Risk: Burst pipes, catastrophic flooding

### VEHICLES (Per Vehicle)

**Regular Maintenance**
86. Oil change | Frequency: Every 3-6 months or 3K-7K miles | Priority: Urgent | Risk: Engine failure ($3K-8K replacement)
87. Tire rotation | Frequency: Every 6 months or 5K-8K miles | Priority: Important | Risk: Uneven wear, early tire replacement ($400-1200)
88. Check tire pressure | Frequency: Monthly | Priority: Important | Risk: Blowout, poor fuel economy, unsafe handling
89. Inspect brake pads/rotors | Frequency: Annual or per warning signs | Priority: Urgent | Risk: Brake failure, accident, injury/death
90. Replace engine air filter | Frequency: Annual or 12K-15K miles | Priority: Nice to Have | Risk: Reduced performance, 10% worse MPG
91. Replace cabin air filter | Frequency: Annual or 12K-15K miles | Priority: Nice to Have | Risk: Poor air quality, reduced HVAC performance
92. Check/top off fluids | Frequency: Monthly | Priority: Important | Risk: Engine/transmission damage ($2K-8K)
93. Replace windshield wipers | Frequency: Annual or when streaking | Priority: Nice to Have | Risk: Poor visibility, accident risk
94. Battery test | Frequency: Annual (before winter) | Priority: Important | Risk: Being stranded, no-start condition
95. Replace battery | Frequency: Every 3-5 years | Priority: Important | Risk: Being stranded, electrical system damage
96. Inspect belts and hoses | Frequency: Annual | Priority: Important | Risk: Breakdown, engine overheating, being stranded
97. Wheel alignment check | Frequency: Annual or after hitting curbs/potholes | Priority: Nice to Have | Risk: Uneven tire wear, poor handling
98. Transmission service | Frequency: Every 30K-60K miles (check manual) | Priority: Important | Risk: Transmission failure ($2K-6K repair)
99. Coolant flush | Frequency: Every 30K miles or 2-3 years | Priority: Important | Risk: Engine overheating, head gasket failure ($1K-3K)
100. Brake fluid flush | Frequency: Every 2-3 years | Priority: Nice to Have | Risk: Brake system corrosion, reduced braking
101. Detail/wash car | Frequency: Monthly or as needed | Priority: Optional | Risk: Paint damage, rust, reduced resale value

**Administrative**
102. Vehicle registration renewal | Frequency: Annual | Priority: Urgent | Risk: Fines ($100-500), vehicle impound, cannot drive legally
103. Insurance policy review | Frequency: Annual | Priority: Important | Risk: Overpaying, coverage gaps, liability exposure
104. State inspection/emissions | Frequency: Annual or biennial (state-dependent) | Priority: Urgent | Risk: Fines, cannot renew registration
105. Update mileage for insurance | Frequency: Annual | Priority: Nice to Have | Risk: Overpaying for coverage
106. Check recall notices | Frequency: Quarterly | Priority: Important | Risk: Safety hazards, component failure
107. Review car loan/payment | Frequency: Annual | Priority: Nice to Have | Risk: Overpaying, missed refinancing opportunity

### FINANCIAL & ADMINISTRATIVE

**Credit & Banking**
108. Check credit report (each bureau) | Frequency: Every 4 months (rotate 3 bureaus) | Priority: Important | Risk: Identity theft undetected, credit damage, loan denial
109. Review credit card statements | Frequency: Monthly | Priority: Important | Risk: Fraud, unauthorized charges, overspending
110. Review bank account fees | Frequency: Quarterly | Priority: Nice to Have | Risk: Hundreds in unnecessary fees annually
111. Update emergency contacts | Frequency: Annual | Priority: Nice to Have | Risk: Inaccessible accounts in emergency

**Insurance**
112. Review homeowners insurance coverage | Frequency: Annual | Priority: Urgent | Risk: 30-50% underinsured if home value increased, massive out-of-pocket loss
113. Update home valuation for insurance | Frequency: Annual | Priority: Urgent | Risk: Being underinsured by $100K+, major financial loss in disaster
114. Review auto insurance rates | Frequency: Annual | Priority: Nice to Have | Risk: Overpaying $200-800/year
115. Review life insurance needs | Frequency: Annual or after major life changes | Priority: Important | Risk: Family financial hardship, insufficient coverage
116. Review umbrella policy | Frequency: Annual | Priority: Nice to Have | Risk: Liability exposure beyond standard coverage

**Subscriptions & Spending**
117. Audit subscriptions/memberships | Frequency: Quarterly | Priority: Nice to Have | Risk: $500-2000/year wasted on unused services
118. Review streaming services | Frequency: Quarterly | Priority: Optional | Risk: Paying for duplicate/unused content
119. Cancel unused gym/club memberships | Frequency: Quarterly | Priority: Optional | Risk: $50-150/month wasted

**Investments & Planning**
120. Review investment allocations | Frequency: Annual | Priority: Important | Risk: Poor returns, misaligned with goals, excessive fees
121. Rebalance portfolio | Frequency: Annual or when >5% drift | Priority: Important | Risk: Unintended risk exposure, poor performance
122. Review retirement contributions | Frequency: Annual (January) | Priority: Important | Risk: Missing tax advantages, under-saving $1K-10K/year
123. Max out tax-advantaged accounts | Frequency: Before Dec 31 | Priority: Important | Risk: Losing $1K-5K+ in tax benefits
124. Check beneficiaries on accounts | Frequency: Annual or after life changes | Priority: Important | Risk: Assets going to wrong person, estate conflicts
125. Review estate planning documents | Frequency: Every 3-5 years or after major life change | Priority: Important | Risk: Outdated will, wrong guardians, estate fights

**Tax Planning**
126. Charitable donation deadline | Frequency: Before Dec 31 | Priority: Nice to Have | Risk: Missing $300-10K+ tax deduction
127. Harvest tax losses | Frequency: Before Dec 31 | Priority: Nice to Have | Risk: Missing opportunity to offset gains, overpaying taxes
128. Review withholding/estimated taxes | Frequency: Quarterly | Priority: Nice to Have | Risk: Tax penalty, large unexpected bill
129. Organize tax documents | Frequency: January-February | Priority: Important | Risk: Missing deductions, filing errors, audit risk
130. HSA contribution max-out | Frequency: Before Dec 31 | Priority: Nice to Have | Risk: Missing triple-tax-advantaged savings

**Other Admin**
131. Update passwords (critical accounts) | Frequency: Quarterly | Priority: Important | Risk: Account compromise, identity theft, financial loss
132. Review phone/internet/cable plans | Frequency: Annual | Priority: Nice to Have | Risk: Overpaying $200-1000/year
133. Check for unclaimed property | Frequency: Annual | Priority: Optional | Risk: Leaving money unclaimed
134. Shred old financial documents | Frequency: Annual | Priority: Nice to Have | Risk: Identity theft from discarded documents

---

## 8. Investiture Framework Mapping

### How This App Fits Investiture Architecture

**src/** - React Components & UI
- `/pages` - Dashboard, History, Settings, Onboarding
- `/components/common` - Button, Card, Modal, Input
- `/components/dashboard` - TaskCard, FilterBar, TimelineSection
- `/components/onboarding` - Multi-step form components
- `/components/history` - HistoryList, SummaryCards
- `/components/settings` - ProfileEditor, VehicleManager

**design-system/** - Visual Foundation
- Use existing `tokens.css` for colors, spacing, typography
- Add task-specific color tokens:
  - `--color-urgent` (red)
  - `--color-important` (orange)
  - `--color-nice-to-have` (yellow)
  - `--color-optional` (gray)
- Priority badges, status indicators

**content/** - User-Facing Strings
- `en.json` - All UI text including:
  - Task names and descriptions
  - Error messages
  - Form labels
  - Navigation items
  - Persona descriptions
  - Help text

**core/** - Pure Business Logic
- `taskFilters.js` - Filter tasks by category, priority, vehicle
- `dueDateCalculator.js` - Calculate due dates based on frequency
- `personaAdjuster.js` - Apply persona rules to tasks
- `urgencyScorer.js` - Calculate urgency/priority
- `taskSorter.js` - Sort tasks by urgency, date, priority
- `dateUtils.js` - Format dates, calculate seasons
- `validators.js` - Validate form inputs

**services/** - External Integrations
- `api.js` - Backend API client (auth, tasks, history)
- `propertyData.js` - Zillow/Attom API integration
- `localStorage.js` - Local storage utilities
- `auth.js` - Authentication service

### Architecture Principles Applied

1. **UI in src/** - All React components stay in src/
2. **Strings in content/** - No hardcoded text in components
3. **Styles use tokens** - All colors/spacing from design-system/
4. **Logic in core/** - Task calculations are pure functions
5. **API calls in services/** - All external data through services/

---

## END OF PRD

**Status:** Ready for Implementation with Investiture Framework
**Next Steps:**
1. Review PRD and ask clarifying questions
2. Plan initial implementation phase
3. Begin building within Investiture structure
