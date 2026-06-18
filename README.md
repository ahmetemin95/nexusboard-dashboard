# 📊 NexusBoard — Business Analytics Dashboard

A modern, responsive business analytics dashboard built with vanilla HTML, CSS, and JavaScript. Features real-time metrics, interactive charts, data tables, and a clean dark UI.

## ✨ Features

- **Dark Modern UI** — Sleek dark theme with indigo accent colors
- **Fully Responsive** — Collapsible sidebar, mobile-optimized layout
- **Interactive Charts** — Revenue trends (line), category breakdown (doughnut) via Chart.js
- **Real-time Stats** — Animated stat cards with sparkline mini-charts
- **Data Table** — Sortable orders table with status badges
- **Activity Feed** — Live activity timeline with color-coded events
- **Top Products** — Performance ranking with revenue data
- **Search & Notifications** — Functional top bar with search and alert indicators

## 🛠️ Tech Stack

- **HTML5** — Semantic, accessible structure
- **CSS3** — Custom properties, CSS Grid, Flexbox, transitions
- **Vanilla JavaScript** — DOM manipulation, IntersectionObserver, Canvas API
- **Chart.js 4** — Line and doughnut charts (via CDN)
- **Google Fonts** — Inter

## 📁 Project Structure

```
showcase-dashboard/
├── index.html      # Main HTML file
├── style.css       # All styles
├── script.js       # Charts, animations & interactions
└── README.md       # This file
```

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/ahmetemin95/nexusboard-dashboard.git
   ```
2. Open `index.html` in your browser

No build tools required. Chart.js is loaded via CDN.

## 📱 Responsive Design

| Screen | Layout |
|--------|--------|
| Desktop (>1200px) | Full sidebar + 4-column stats + 2-column charts |
| Tablet (768-1200px) | Full sidebar + 2-column stats + single column |
| Mobile (<768px) | Hidden sidebar (toggle) + single column |

## 📄 License

MIT License
