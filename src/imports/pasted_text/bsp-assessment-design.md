Design a complete end-to-end SaaS web application for a “BSP Behavioral Assessment” platform for individual users.

The experience should be modern, minimal, highly interactive, and psychologically engaging. Use light mode UI, soft shadows, rounded corners (12–16px), clean typography, and a professional color system (Primary: Deep Navy/Indigo, Secondary: Neutral Greys, Accent: Subtle Blue/Green for insights).

The product should feel like a premium coaching + assessment platform.

-----------------------------------
AUTH FLOW (LOGIN EXPERIENCE)
-----------------------------------
Design a visually engaging login experience:
- Split layout:
  LEFT: Illustration or abstract visual showing “self-awareness, growth, behavior”
  RIGHT: Login form
- Fields: Email, Password
- Options: Continue with Google, Forgot Password
- CTA: “Login”
- Add emotional microcopy:
  “Understand yourself better in just 10 minutes”
- Include:
  - Error states
  - Loading states
  - Success transition animation

-----------------------------------
DASHBOARD
-----------------------------------
Post-login dashboard (based on SaaS admin UI):

LEFT SIDEBAR:
- Dashboard
- BSP Assessment
- Results
- Scheduling
- Micro-learning

TOP BAR:
- Notifications
- Profile avatar

MAIN:
- Welcome section: “Welcome back, John Doe”
- Action Cards:
  - Take Assessment
  - View Results
  - Schedule Session
  - Open Bispy Bot

- Assessment Status Card:
  - Completion %
  - Date
  - CTA: View Results

- Behavioral Profile Chart (placeholder)

- Recommended Learning:
  - Cards with duration + tags (High/Medium)

RIGHT PANEL:
- Growth Spark (motivational quote)
- Progress tracking (modules, sessions, hours)
- Upcoming session

-----------------------------------
ASSESSMENT ENTRY (INTRO PAGE)
-----------------------------------
- Title: BSP Assessment
- Subtitle: “6–15 minutes • 12–60 questions”

LEFT:
- Intro video player

Below:
- “How to Answer”
  - Answer based on natural tendencies
  - No right or wrong answers
  - Save & resume later

RIGHT:
- Cards:
  - What it Measures (communication, decision-making, team dynamics)
  - Why it Matters (relationships, effectiveness)
  - What You’ll Receive (profile + report + strategies)

CTA:
- “Continue to Instructions”

-----------------------------------
INSTRUCTION PAGE
-----------------------------------
Two-column layout:

LEFT:
- How to Answer
- Understanding the Scale:
  - 1 = Least like me
  - 5 = Sometimes
  - 10 = Most like me
- Important Notes

RIGHT:
- Interactive sliders (demo examples)
- Real-time value update

Highlight Tip:
“Use the full 1–10 range for more accurate results”

CTA:
- “Start Assessment”

-----------------------------------
ASSESSMENT EXPERIENCE (CORE UX)
-----------------------------------
Create a highly interactive stepper-based experience.

STEPPER (TOP):
1. Professional Typical
2. Professional Stressful
3. Personal Typical
4. Personal Stressful

Each step contains EXACTLY 15 questions (total 60 questions).
Use structured question format from dataset.

Each question:
- 1 question prompt
- 4 answer options

Each option:
- Slider (1–10 scale)

CRITICAL INTERACTION RULE:
- User MUST assign:
  - One option = 10 (Most like me)
  - One option = 1 (Least like me)
  - Remaining two = between 2–9

System must:
- Prevent invalid selections
- Show real-time validation
- Highlight:
  - 10 → strongest (accent highlight)
  - 1 → weakest (subtle contrast)
- Show warning if rule not satisfied

UX DESIGN:
- Card-based question layout
- One question at a time (focus mode)
- OR grouped (3–5 per screen max)

Enhancements:
- Smooth slider animations
- Hover states
- Micro-feedback
- Progress indicator:
  “Question 3 of 15”
- Autosave
- Sticky footer navigation:
  Previous / Next

Microcopy:
- “1 = Least like me”
- “10 = Most like me”

Make this section:
- Highly engaging
- Low cognitive load
- Gamified but professional

-----------------------------------
FINAL STEP (SUBMISSION)
-----------------------------------
- Summary screen:
  - Completion overview
- CTA:
  “Submit Assessment”

On click:
- Show intelligent loading state:
  “Analyzing your behavioral patterns…”

-----------------------------------
REPORT (RESULT EXPERIENCE)
-----------------------------------
Reimagine the report (DO NOT change content, only redesign layout).

STRUCTURE:

1. INTRO SECTION
- Welcome message
- Explanation of behavioral assessment
- Purpose: awareness & growth

2. OVERALL BEHAVIORAL TYPE
- Highlight main type (e.g., HUMANITARIAN)
- Visual: quadrant or radial graph

3. FOUR QUADRANTS BREAKDOWN
- Professional Typical
- Professional Stressful
- Personal Typical
- Personal Stressful

Each includes:
- Type name
- Graph (Control / Affiliate / Retreat / Awareness)
- Visual comparison bars

4. DEEP DIVE SECTIONS
For each type:
- Description
- Strengths
- Needs
- Likes / Dislikes
- Work preferences
- Warning signs

5. COMMUNICATION INSIGHTS
- How to interact with different behavioral types

6. STRESS MANAGEMENT
- Personalized recommendations
- Actionable steps

7. BEHAVIOR VS PERSONALITY
- Educational section (visual storytelling)

8. COLOR MODEL (RED / GREEN / GRAY / BLUE)
- Visual explanation
- Interactive diagram

9. NEXT STEPS
- Coaching
- Workshops
- Contact CTA

FEATURES:
- Download as PDF
- Share via email
- Print-friendly layout

-----------------------------------
BISPY BOT (AI COACH)
-----------------------------------
After report loads:
- Auto-trigger chatbot popup:
  “Hi, I’m Bispy Bot. Let’s work on your growth.”

Mentor Persona:
- Dr. John Mlinarcik

Capabilities:
- Explain report
- Suggest next steps
- Recommend coaching
- Ask reflective questions

Behavior:
- Proactive nudges:
  “Would you like to improve your communication style?”
- Context-aware (based on report type)

UI:
- Floating chat widget
- Expandable panel
- Friendly + intelligent tone

-----------------------------------
GENERAL UX REQUIREMENTS
-----------------------------------
- Consistent spacing system (8px grid)
- Component-based design
- Reusable cards, sliders, stepper, charts
- Accessibility (readable contrast, clear labels)
- Smooth transitions across journey

The entire experience should feel:
- Insightful
- Guided
- Personalized
- Coaching-driven