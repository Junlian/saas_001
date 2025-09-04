# StoryShort SaaS - UI Design & Development Plan

## Project Overview
A simple SaaS clone of StoryShort.ai that converts text/scripts into AI-generated short videos with subscription-based monetization.

## Core User Flow
```
Landing → Signup/Login → Dashboard → Generate Video → Download → Manage Subscription
```

## UI Pages & Components

### 1. Landing Page (`/`)
**Purpose**: Convert visitors to users with clear value proposition

**Components**:
- **Hero Section**
  - Main headline: "Create AI-Powered Videos in Minutes"
  - Subtitle: Brief explanation of the service
  - Primary CTA: "Get Started Free" (→ signup)
  - Secondary CTA: "Login" (→ login)

- **Features Section**
  - 3-4 feature cards showing key benefits:
    - AI Script Generation
    - Text-to-Video Conversion
    - HD Export & Download
    - Commercial License (Pro)

- **Pricing Table**
  - Free Plan: 3 videos/month, watermarked
  - Starter Plan: $19/mo, 20 videos/month, HD export
  - Pro Plan: $59/mo, 100 videos/month, brand kit
  - Enterprise: $199/mo, unlimited, API access

- **Footer**
  - Simple links (Privacy, Terms, Support)

**Key Features**:
- Clean, modern design with gradient backgrounds
- Mobile-responsive pricing cards
- Direct subscription links to Stripe Checkout

### 2. Authentication Pages

#### Signup Page (`/signup`)
**Components**:
- Centered form card with:
  - Email input field
  - Password input field
  - "Sign Up" button
  - Link to login page
  - Success/error message display

#### Login Page (`/login`)
**Components**:
- Similar form card with:
  - Email input field
  - Password input field
  - "Login" button
  - Link to signup page
  - Success/error message display

**Features**:
- Firebase Auth integration
- Form validation
- Auto-redirect to dashboard on success

### 3. Dashboard Page (`/dashboard`)
**Purpose**: Main workspace for logged-in users

**Components**:
- **Header Bar**
  - Logo/brand name
  - User email display
  - Logout button

- **Subscription Status Card**
  - Current plan display
  - Usage counter (e.g., "5/20 videos this month")
  - "Manage Subscription" button (→ Stripe Billing Portal)
  - Upgrade prompts for free users

- **Main Action Area**
  - Large "Create New Video" button/card
  - Recent videos list (if keeping history)

- **Quick Stats** (optional)
  - Videos generated this month
  - Plan status
  - Next billing date

### 4. Video Generation Page (`/generate`)
**Purpose**: Core functionality - convert text to video

**Components**:
- **Input Section**
  - Large textarea for user input
  - Character counter (e.g., max 1000 chars)
  - "Generate Video" button

- **Processing State**
  - Loading spinner with progress text:
    - "Generating script..."
    - "Creating video..."
    - "Finalizing..."

- **Result Section**
  - Generated script display
  - Video player with controls
  - Download button
  - "Generate Another" button

**Features**:
- Real-time character counting
- Progress indicators during AI processing
- Error handling for failed generations
- Quota enforcement (disable button when limit reached)

### 5. Subscription Management
**Purpose**: Handle Stripe Billing Portal integration

**Flow**:
- User clicks "Manage Subscription" → API call → Redirect to Stripe
- After managing subscription → Return to dashboard
- Dashboard refreshes subscription status

## Technical Architecture Diagram

```
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   Frontend      │    │   API Routes     │    │   Services      │
│   (Next.js)     │    │                  │    │                 │
├─────────────────┤    ├──────────────────┤    ├─────────────────┤
│ Landing Page    │───▶│ /api/generate    │───▶│ storyService    │
│ Auth Pages      │    │ /api/checkout    │    │ usageService    │
│ Dashboard       │    │ /api/webhook     │    │ storageService  │
│ Generate Page   │    │ /api/subscription│    │                 │
└─────────────────┘    │ /api/billing     │    └─────────────────┘
                       └──────────────────┘              │
                                                          ▼
┌─────────────────┐    ┌──────────────────┐    ┌─────────────────┐
│   External APIs │    │   Database       │    │   Storage       │
├─────────────────┤    ├──────────────────┤    ├─────────────────┤
│ OpenAI (GPT)    │    │ Firebase         │    │ Firebase        │
│ Replicate       │    │ - Users          │    │ Storage         │
│ Stripe          │    │ - Subscriptions  │    │ - Videos        │
│                 │    │ - Usage          │    │                 │
└─────────────────┘    └──────────────────┘    └─────────────────┘
```

## Component Structure

### Shared Components
```
/components
  /ui
    - Button.tsx
    - Input.tsx
    - Card.tsx
    - LoadingSpinner.tsx
  /layout
    - Header.tsx
    - Footer.tsx
  /auth
    - AuthForm.tsx
  /dashboard
    - SubscriptionCard.tsx
    - UsageCounter.tsx
  /generate
    - VideoGenerator.tsx
    - VideoPlayer.tsx
```

### Page Components
```
/app
  - page.tsx (Landing)
  - login/page.tsx
  - signup/page.tsx
  - dashboard/page.tsx
  - generate/page.tsx
```

## Design System

### Colors
- Primary: Blue (#2563eb)
- Secondary: Gray (#6b7280)
- Success: Green (#059669)
- Error: Red (#dc2626)
- Background: Light gray (#f9fafb)

### Typography
- Headings: Inter font family, bold weights
- Body: Inter font family, regular weight
- Monospace: For code/API responses

### Layout
- Max width: 1200px centered
- Mobile-first responsive design
- 16px base font size
- 8px grid system for spacing

## Key User Interactions

### 1. First-Time User Journey
```
Landing → "Get Started Free" → Signup → Dashboard → "Create New Video" → Generate → Download
```

### 2. Returning User Journey
```
Landing → Login → Dashboard → Generate → Download
```

### 3. Upgrade Journey
```
Dashboard (quota warning) → Pricing table → Stripe Checkout → Dashboard (upgraded)
```

### 4. Subscription Management
```
Dashboard → "Manage Subscription" → Stripe Portal → Dashboard (updated status)
```

## Development Phases

### Phase 1: Core Pages (Week 1)
- Landing page with pricing
- Authentication (signup/login)
- Basic dashboard

### Phase 2: Core Functionality (Week 2)
- Video generation page
- API integration (OpenAI + Replicate)
- Firebase storage integration

### Phase 3: Subscription Features (Week 3)
- Stripe integration
- Usage tracking
- Billing portal

### Phase 4: Polish & Deploy (Week 4)
- Error handling
- Loading states
- Mobile optimization
- Production deployment

## Mobile Considerations

### Responsive Breakpoints
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

### Mobile-Specific Features
- Simplified navigation
- Touch-friendly buttons (min 44px)
- Stack pricing cards vertically
- Optimize video player for mobile

## Performance Considerations

### Critical Features
- Fast page loads (< 3s)
- Optimized images/videos
- Efficient API calls
- Progressive loading states

### Optimization Strategies
- Next.js Image optimization
- Code splitting by routes
- Lazy loading for video player
- CDN for static assets

## Security & Privacy

### User Data Protection
- All API calls authenticated
- User videos stored securely
- No personal data in URLs
- HTTPS everywhere

### Rate Limiting
- API endpoint protection
- User quota enforcement
- Abuse prevention

This plan provides a comprehensive foundation for building a simple yet effective SaaS MVP that can generate revenue quickly while maintaining low development costs.