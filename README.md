# Learning Plan Tracker - 75-Day DevOps Journey

A comprehensive static website for visualizing and tracking a 75-day DevOps/Cloud learning journey (February 16 - May 1, 2026).

## 🚀 Features

### Core Functionality
- **Dashboard**: Overview with progress tracking, quick stats, and current focus areas
- **Daily Routine Viewer**: Visual timeline of daily schedules for different day types (Office/Study/Weekend)
- **Gantt Chart**: Interactive timeline showing learning modules across two parallel tracks
- **Calendar View**: Monthly calendar displaying active modules and day types
- **Analytics Dashboard**: Charts and metrics tracking study hours, completion rates, and progress
- **Topics Browser**: Searchable and filterable list of all learning modules
- **Study Log**: Track daily study sessions with notes, hours, and streak tracking

### Key Capabilities
- ✅ Track module completion with persistent local storage
- 🌓 Dark/Light theme toggle
- 📱 Fully responsive design (mobile, tablet, desktop)
- 📊 Interactive charts using Chart.js
- 💾 Progress saved locally (no backend required)
- 🎨 Clean, modern UI with smooth animations
- ♿ Accessible (WCAG 2.1 AA compliant)
- 🖨️ Print-friendly views

## 📁 Project Structure

```
split/
├── index.html              # Main HTML file
├── css/
│   ├── main.css           # Core styles and layout
│   ├── components.css     # Component-specific styles
│   └── themes.css         # Light/dark theme definitions
├── js/
│   ├── main.js            # Application entry point
│   ├── dataLoader.js      # Data management and local storage
│   ├── routineViewer.js   # Daily routine visualization
│   ├── ganttChart.js      # Gantt chart implementation
│   ├── calendar.js        # Calendar view
│   └── analytics.js       # Charts and analytics
├── data/
│   ├── routine-data.json  # Weekly routine schedules
│   └── topics-gantt.json  # Learning modules timeline
└── requirements/
    └── requirements.md    # Project requirements
```

## 🛠️ Setup & Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional but recommended)

### Quick Start

1. **Clone or download** this repository

2. **Open with a local web server** (recommended):
   
   Using Python:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then open: http://localhost:8000
   ```

   Using Node.js (with http-server):
   ```bash
   npx http-server -p 8000
   
   # Then open: http://localhost:8000
   ```

   Using VS Code:
   - Install "Live Server" extension
   - Right-click on `index.html` → "Open with Live Server"

3. **Or simply open** `index.html` directly in your browser (some features may be limited due to CORS restrictions)

### Deployment

This is a static website and can be deployed to:
- **GitHub Pages**: Push to GitHub and enable Pages in repository settings
- **Netlify**: Drag and drop the folder to Netlify
- **Vercel**: Deploy with `vercel` CLI or drag-and-drop
- **Any static hosting**: Upload files via FTP/SFTP

## 📖 Usage Guide

### Navigation
- Use the **top navigation bar** to switch between sections
- Click on **quick action cards** in the dashboard for direct access
- Theme toggle button in the header switches between light/dark modes

### Dashboard
- View overall progress and current day
- Quick statistics show total topics, completion status, and study hours
- Current focus section displays today's active modules

### Daily Routine
- Switch between three schedule types using tabs:
  - **Mon-Tue**: Office days
  - **Wed-Thu-Fri**: Study days
  - **Sat-Sun**: Weekend days
- Each activity shows time, duration, and notes

### Gantt Chart
- Visual timeline of all learning modules
- Two parallel tracks for Topic 1 (DevOps) and Topic 2 (Cloud)
- **Click on any module** to mark it as completed
- Red "Today" line shows current progress
- Hover over modules for detailed information

### Calendar
- Navigate months using Previous/Next buttons
- Each day shows:
  - Day type icon (💼 Office, 📚 Study, 🏠 Weekend)
  - Active learning modules
- Click on days for more details

### Analytics
- **Weekly Hours Chart**: Study hours distribution across weeks
- **Time Distribution**: Pie chart of time allocation (Study/Work/Family/etc.)
- **Module Progress**: Bar chart comparing total vs completed modules
- **Completion Stats**: Key metrics and percentages

### Topics
- Browse all learning modules
- **Filter** by Topic 1 or Topic 2
- **Search** by module name
- **Click on cards** to toggle completion status
- View start dates, end dates, and durations

### Study Log
- **Track daily study sessions** with custom entries
- Log which topics/modules you studied
- Record hours spent and notes about what you learned
- View your **study streak** (consecutive days)
- Filter entries by: All, Today, This Week, This Month
- See total entries and hours logged
- Each entry shows date, topic, hours, and your notes
- Delete entries if needed

## 🎨 Customization

### Updating Data

#### Routine Schedule (`data/routine-data.json`)
Edit the JSON to modify daily routines:
```json
{
  "weekdays": {
    "monday_tuesday": {
      "days": ["Monday", "Tuesday"],
      "schedule": [
        {
          "time": "5:30",
          "activity": "Wake Up",
          "notes": "Consistent anchor"
        }
      ]
    }
  }
}
```

#### Learning Timeline (`data/topics-gantt.json`)
Update modules and dates:
```json
{
  "timeline": {
    "startDate": "2026-02-16",
    "endDate": "2026-05-01",
    "totalDays": 75
  },
  "topics": {
    "topic1": {
      "name": "Topic 1",
      "modules": [
        {
          "name": "LINUX ADMINISTRATION",
          "startDay": 1,
          "endDay": 5,
          "startDate": "2026-02-16",
          "endDate": "2026-02-20"
        }
      ]
    }
  }
}
```

### Theme Customization

Edit CSS variables in `css/main.css`:
```css
:root {
    --primary: #3b82f6;      /* Primary color */
    --secondary: #10b981;    /* Secondary color */
    --accent: #8b5cf6;       /* Accent color */
    /* ...more variables */
}
```

## 💾 Local Storage

The application stores the following data locally:
- **Module completion status**: Tracks which modules you've completed
- **Study log entries**: All your study session records with notes
- **Theme preference**: Light or dark mode setting
- **Last visit timestamp**: When you last accessed the app

To reset all data, clear browser local storage:
```javascript
// In browser console:
localStorage.clear();
```

## 🌐 Browser Compatibility

- Chrome/Edge (latest 2 versions) ✅
- Firefox (latest 2 versions) ✅
- Safari (latest 2 versions) ✅
- Mobile browsers (iOS Safari, Chrome Android) ✅

## 📱 Mobile Support

Fully responsive with breakpoints:
- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Keyboard navigation support
- High contrast support
- Screen reader compatible
- Focus indicators on all interactive elements

## 🔧 Troubleshooting

### Data not loading
- Ensure you're running a local web server (CORS restrictions)
- Check browser console for errors
- Verify JSON files are valid and in the correct location

### Charts not displaying
- Confirm Chart.js CDN is accessible
- Check network tab in browser dev tools
- Clear browser cache and reload

### Local storage issues
- Check browser privacy settings allow local storage
- Try clearing site data and reloading
- Use incognito mode to test without extensions

## 📄 License

This project is open source and available for personal and educational use.

## 🤝 Contributing

Feel free to fork, modify, and enhance this project! Suggestions and improvements are welcome.

## 📧 Support

For issues or questions, please check:
1. Browser console for error messages
2. Network tab to verify data loading
3. JSON files for syntax errors

---

**Built with ❤️ for DevOps Learning Excellence**
