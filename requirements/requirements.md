# Learning Plan Visualization Website - Requirements

## Project Overview
A static website to visualize daily routines and learning timelines for a 75-day DevOps/Cloud learning plan (Feb 16 - May 1, 2026).

## Data Sources
- `data/routine-data.json` - Weekly routine schedules (Mon-Tue, Wed-Thu-Fri, Sat-Sun)
- `data/topics-gantt.json` - Learning topics Gantt chart with 2 parallel tracks

## Core Features

### 1. Homepage / Dashboard
- **Purpose**: Landing page with overview and navigation
- **Components**:
  - Hero section with plan duration and progress
  - Quick stats (total topics, weeks completed, study hours)
  - Navigation cards to main sections
  - Current day/week highlight
  - Progress bar showing overall completion

### 2. Daily Routine Viewer
- **Purpose**: Display weekly schedules in an easy-to-read format
- **Features**:
  - Tab/toggle navigation between:
    - Monday-Tuesday (Office days)
    - Wednesday-Thursday-Friday (Study days)
    - Saturday-Sunday (Weekend)
  - Timeline visualization for each schedule type
  - Color-coded activities (Study, Work, Family, Rest, Travel)
  - Time duration badges
  - Searchable/filterable by activity type
  - Collapsible notes/rationale for each time block
  - Print-friendly view
  - Daily checklist mode (mark activities as complete)

### 3. Gantt Chart Visualization
- **Purpose**: Visual timeline of learning topics over 11 weeks
- **Features**:
  - Interactive Gantt chart with two swim lanes (Topic 1 & Topic 2)
  - Hover tooltips showing:
    - Module name
    - Duration
    - Start/End dates
    - Week numbers
  - Color-coded modules by category
  - Week markers and date labels
  - Current day indicator (vertical line)
  - Zoom controls (week/month view)
  - Module completion tracking (click to mark done)
  - Progress percentage per topic track
  - Legend for module categories

### 4. Calendar View
- **Purpose**: Monthly calendar showing both routine and topics
- **Features**:
  - Month-by-month navigation (Feb, Mar, Apr, May 2026)
  - Each day shows:
    - Day type (Office/Study/Weekend)
    - Active learning modules
    - Key time blocks
  - Color intensity based on study hours
  - Click day for detailed view
  - Week number display
  - Today indicator

### 5. Analytics Dashboard
- **Purpose**: Track progress and study metrics
- **Metrics to Display**:
  - Total study hours planned vs. completed
  - Study hours by week (bar chart)
  - Study hours by day type (pie chart)
  - Module completion status
  - Upcoming milestones
  - Time distribution (Study/Work/Rest/Other)
  - Streak tracking (consecutive study days)

### 6. Topic Deep Dive
- **Purpose**: Detailed view of each learning module
- **Features**:
  - List/card view of all modules
  - Filter by Topic 1 or Topic 2
  - Sort by: date, duration, completion status
  - Each module card shows:
    - Name and description
    - Duration and dates
    - Week(s) covered
    - Status (Not Started/In Progress/Completed)
    - Notes section (editable)
    - Related resources (links, docs)
  - Search functionality

## Technical Requirements

### Technology Stack
- **Frontend**: HTML5, CSS3, JavaScript (Vanilla or React/Vue)
- **Charting**: Chart.js or D3.js for visualizations
- **Gantt Library**: Frappe Gantt or DHTMLX Gantt
- **Styling**: Tailwind CSS or custom CSS with responsive design
- **Data**: JSON files (no backend required)
- **Build**: Optional - Vite or Webpack for bundling
- **Hosting**: Static hosting (GitHub Pages, Netlify, Vercel)

### Design Requirements
- **Responsive**: Mobile-first design (breakpoints: 640px, 768px, 1024px, 1280px)
- **Theme**: 
  - Light and dark mode toggle
  - Professional color scheme (blues, greens for productivity)
  - High contrast for accessibility
- **Typography**: Clear hierarchy, readable fonts (Inter, Roboto, or system fonts)
- **Loading**: Skeleton screens for data loading
- **Icons**: Feather Icons or Heroicons

### Browser Support
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

### Performance
- Initial load < 3 seconds
- Lighthouse score > 90
- Optimized images and assets
- Lazy loading for non-critical components

## Data Management

### Local Storage Features
- Save progress/completion status
- Save notes for modules
- Theme preference
- Last viewed page
- Export progress as JSON/CSV

### Data Updates
- Easy JSON file updates without code changes
- Validation for JSON structure
- Error handling for missing/malformed data

## User Experience

### Navigation
- Sticky header with menu
- Breadcrumb navigation
- Keyboard shortcuts
- Quick jump to today/current week

### Interactivity
- Smooth transitions and animations
- Hover states for interactive elements
- Loading indicators
- Empty states with helpful messages
- Confirmation dialogs for actions

### Accessibility
- WCAG 2.1 AA compliance
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Screen reader support
- Focus indicators

## Optional Enhancements (Future)

### Phase 2 Features
- Export views as PDF/PNG
- Integration with calendar apps (iCal export)
- Pomodoro timer integration
- Note-taking within each module
- Resource library with links
- Study session logger
- Reminder notifications (browser notifications)

### Phase 3 Features
- Comparison with actual vs. planned time
- AI-powered study recommendations
- Social sharing of progress
- Multiple plan support
- Mobile app (PWA)

## File Structure
```
/
├── index.html
├── css/
│   ├── main.css
│   ├── components.css
│   └── themes.css
├── js/
│   ├── main.js
│   ├── routineViewer.js
│   ├── ganttChart.js
│   ├── calendar.js
│   ├── analytics.js
│   └── dataLoader.js
├── data/
│   ├── routine-data.json
│   └── topics-gantt.json
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   └── (reusable UI components)
└── README.md
```

## Success Criteria
- ✅ All JSON data loads correctly
- ✅ Gantt chart displays all 75 days accurately
- ✅ Routine schedules display for all day types
- ✅ Responsive on all device sizes
- ✅ Dark/light mode works seamlessly
- ✅ Progress tracking persists across sessions
- ✅ Fast load times and smooth interactions
- ✅ Accessible to users with disabilities
- ✅ No console errors
- ✅ Works offline (PWA optional)

## Timeline Estimate
- **Phase 1 (MVP)**: 3-5 days
  - Basic layout and navigation
  - Routine viewer
  - Simple Gantt chart
  - Calendar view
- **Phase 2 (Enhanced)**: 2-3 days
  - Analytics dashboard
  - Progress tracking
  - Dark mode
  - Polish and refinements
- **Phase 3 (Optional)**: 1-2 days
  - Advanced features
  - PWA setup
  - Performance optimization

## Testing Checklist
- [ ] Data loads from JSON files
- [ ] All views render correctly
- [ ] Navigation works across all pages
- [ ] Responsive design on mobile/tablet/desktop
- [ ] Dark mode toggle functional
- [ ] Progress saves to local storage
- [ ] Charts render without errors
- [ ] Hover tooltips work
- [ ] Keyboard navigation
- [ ] Print styles
- [ ] Cross-browser testing
- [ ] Accessibility audit (Lighthouse, axe)

## Documentation Needs
- README with setup instructions
- User guide for features
- Code documentation (JSDoc)
- Deployment guide
- Data format specification
