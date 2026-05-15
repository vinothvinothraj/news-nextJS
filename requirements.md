# Complete Master Prompt — Sri Lanka Tamil News Website (Next.js)

## Master Prompt

Create a modern, fully responsive Sri Lanka Tamil News Website using Next.js 15 (App Router), TypeScript, Tailwind CSS, and a clean scalable architecture.

IMPORTANT:

* Do NOT use external news APIs.
* All news data should be hardcoded locally.
* Sri Lanka Tamil news must be the highest priority.
* International news can also be included.
* Website must feel like a real professional Tamil news portal.
* Focus heavily on mobile responsiveness.
* Build both frontend and admin panel.

---

# Tech Stack

Use:

* Next.js 15 App Router
* TypeScript
* Tailwind CSS
* Shadcn UI
* Framer Motion
* React Icons
* Local JSON/static data
* Context API or Zustand
* React Hook Form
* Zod validation

Do not use external APIs.

---

# Main Website Features

## Homepage

Create a professional Tamil news homepage with:

* Breaking News ticker
* Hero top stories slider
* Latest Sri Lanka Tamil news section
* Trending news section
* International news section
* Politics news
* Cinema news
* Sports news
* Technology news
* Education news
* Health news
* Business news
* Popular articles
* Most viewed articles
* Editor picks
* Video news cards
* Advertisement placeholders
* Sticky mobile bottom navigation
* Modern footer
* Newsletter section

Sri Lanka Tamil news should appear first everywhere.

---

# News Data

Hardcode all news using local JSON or local TypeScript arrays.

Each article should contain:

* id
* title
* slug
* description
* full content
* category
* tags
* image
* publish date
* author
* views
* likes count
* comments count
* featured status
* breaking news status
* trending status

Create at least:

* 50+ Sri Lanka Tamil news articles
* 20+ International news articles
* 10+ Cinema news articles
* 10+ Sports news articles

---

# News Article Page

Each article page must include:

* Large featured image
* Tamil typography optimized layout
* Article title
* Publish date
* Author name
* Category badge
* Reading progress bar
* Share buttons
* WhatsApp share button
* Facebook share button
* Telegram share button
* Like button
* Comment section
* Related news
* Trending sidebar
* Sticky share sidebar
* Mobile optimized reading experience

---

# Like System

Implement frontend like system.

Requirements:

* Like button toggle
* Increase/decrease like count
* Save liked articles in localStorage
* Animated like button
* Display total likes on cards and article page

---

# Comment System

Implement fully working frontend comment system.

Users should be able to:

* Add comments
* Reply to comments
* Delete own comments
* Like comments
* Report comments

Store comments locally using:

* localStorage
  or
* mock local database structure

Each comment includes:

* user name
* avatar
* comment text
* timestamp
* likes count
* replies

---

# Share Features

Include:

* WhatsApp sharing
* Facebook sharing
* Telegram sharing
* Twitter/X sharing
* Copy article link
* Native mobile share support

WhatsApp sharing should work perfectly on mobile devices.

---

# Categories

Create dynamic category pages:

* /category/sri-lanka
* /category/world
* /category/cinema
* /category/sports
* /category/politics
* /category/business
* /category/technology
* /category/education
* /category/health

Each category page should include:

* Featured category article
* News grid
* Trending section
* Infinite scroll UI
* Mobile responsive cards

---

# Search System

Implement frontend search.

Features:

* Search articles instantly
* Tamil keyword support
* Live search suggestions
* Search modal popup
* Highlight matched keywords

---

# Admin Panel

Create complete frontend admin dashboard.

No backend required.

Admin panel should manage local data.

---

## Admin Features

### Dashboard Overview

Show:

* Total articles
* Total comments
* Total likes
* Most viewed article
* Trending article
* Recent comments
* Category statistics

---

## Article Management

Admin can:

* Add new article
* Edit article
* Delete article
* Mark breaking news
* Mark featured news
* Mark trending news
* Change category
* Update image
* Update like count manually
* Manage views count

---

## Comment Management

Admin can:

* View all comments
* Delete comments
* Hide comments
* Approve comments
* View comment likes
* View replies

---

## Like Analytics

Admin dashboard should show:

* Total likes per article
* Most liked articles
* Trending liked posts
* Like growth statistics UI

---

# UI Design Requirements

## Design Style

Create a premium modern Tamil news UI.

Use:

* Glassmorphism cards
* Gradient highlights
* Soft shadows
* Rounded corners
* Sticky navbar
* Sticky bottom mobile menu
* Smooth hover effects
* Animated news cards
* Modern typography
* Spacious layout

---

# Color Theme

Primary colors:

* Red (#E50914)
* White
* Black/Dark Gray

Support:

* Dark mode
* Light mode

---

# Mobile Responsiveness

IMPORTANT:

Website must be extremely mobile friendly.

Optimize for:

* Android devices
* iPhone devices
* Tablets
* Small screens

Include:

* Sticky mobile navigation
* Swipeable sliders
* Touch-friendly buttons
* Responsive typography
* Responsive image scaling
* Bottom mobile menu
* Mobile share popup

---

# Components Required

Create reusable components:

* Navbar
* Mobile Navbar
* Footer
* Hero Slider
* Breaking News Ticker
* News Cards
* Featured News Section
* Trending Sidebar
* Category Tabs
* Search Modal
* Share Buttons
* WhatsApp Share Button
* Like Button
* Comment Form
* Comment Card
* Related News
* Newsletter Form
* Admin Sidebar
* Admin Dashboard Cards
* Analytics Cards
* Mobile Bottom Navigation
* Toast Notifications
* Loading Skeletons

---

# Animations

Use Framer Motion for:

* Page transitions
* Card hover animations
* Like button animation
* Comment animation
* Mobile menu animation
* Search modal animation
* Hero slider transitions
* Scroll reveal effects

---

# SEO Optimization

Implement:

* Dynamic metadata
* Open Graph tags
* Twitter cards
* SEO-friendly URLs
* Optimized Tamil headings
* Lazy image loading
* Fast loading performance

---

# Performance Optimization

Implement:

* Next.js Image optimization
* Lazy loading
* Dynamic imports
* Code splitting
* Server Components
* Fast mobile rendering
* Optimized animations

---

# Folder Structure

Use scalable structure:

src/
├── app/
├── components/
├── data/
├── hooks/
├── lib/
├── store/
├── styles/
├── types/
├── utils/
└── admin/

---

# Data Structure

Store hardcoded news inside:

* data/news.ts
* data/categories.ts
* data/comments.ts
* data/trending.ts

Use realistic Tamil news sample content.

---

# Accessibility

Ensure:

* Semantic HTML
* Keyboard navigation
* ARIA labels
* Good color contrast
* Screen reader support

---

# Deployment Ready

Prepare for:

* Vercel deployment
* Production optimization
* Mobile performance
* SEO indexing

---

# Final Goal

Build a complete professional Sri Lanka Tamil News Website with:

* Modern premium UI
* Mobile-first design
* Hardcoded local news data
* Sri Lanka Tamil news priority
* International news support
* Working like system
* Working comment system
* WhatsApp sharing
* Frontend admin panel
* Like analytics dashboard
* Comment management
* Fast performance
* SEO optimization
* Production-ready scalable architecture

Generate full production-quality code with clean architecture and reusable components.
