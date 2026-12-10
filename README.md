# Devendar Goud | Data Engineering × AI Portfolio

A modern, responsive, production-oriented portfolio designed to showcase skills, engineering projects, and the flagship **AI Data Agent** system.

---

## 🚀 Live Features

1. **Hero Section**:
   - Live Status Badge: `🟢 Currently building: AI Data Agent`
   - High-resolution profile portrait with subtle ambient glow and floating tech badges.
   - Fast direct CTAs to Projects, AI Agent, GitHub, LinkedIn, and Resume.

2. **AI Data Agent Flagship Interactive Showcase**:
   - Interactive data pipeline flow visualizer (`Intent -> Reasoning -> SQL Validation -> Execution -> Insights`).
   - Live query simulator with real SQL generation and automated insights output.
   - Architectural reasoning breakdown (*Why Python, Why SQL, Why RAG, Why Data Engineering*).

3. **Categorized & Honest Skills Matrix**:
   - Categorized across Programming, Data Engineering, Databases, Cloud / Lakehouse (Fabric, Databricks), AI & Agents, and DevOps.
   - Clean, verified technical skill badges without fake percentage meters.

4. **Engineering Case Studies (Problem → Architecture → Implementation → Results)**:
   - Filterable by Category (`All`, `AI & Agents`, `Data Engineering`, `Data Warehousing`).
   - Interactive "Explore Architecture" modals with ASCII diagrams and technical decision rationales.

5. **Milestone Journey & Certifications**:
   - Chronological progression from SQL/Python fundamentals to PySpark distributed compute and AI agents.

6. **Instant Email Copy & Social Links**:
   - One-click copy email button with animated toast confirmation.

---

## 🛠️ Tech Stack

- **Frontend**: Semantic HTML5, Vanilla Modern CSS3, JavaScript (ES6+)
- **Typography**: Google Fonts (*Plus Jakarta Sans* & *JetBrains Mono*)
- **Icons**: Lucide Icons
- **Design Style**: Modern Dark Space Theme with Glassmorphism, Ambient Canvas Particles, and Cyber Grid

---

## 📂 Project Structure

```
Portfolio/
├── index.html                  # Main semantic HTML5 single-page application
├── assets/
│   ├── images/
│   │   └── profile.jpg         # Profile portrait image
│   └── resume/
│       └── README.txt          # Resume text file (can be replaced with resume.pdf)
├── css/
│   ├── style.css               # Core styling tokens, dark theme, glassmorphism
│   ├── animations.css          # Motion effects, glowing rings, float animations
│   └── responsive.css          # Breakpoints for mobile, tablet, and widescreen
├── js/
│   ├── main.js                 # Smooth scroll, nav state, scroll-reveal, particle canvas
│   └── projects.js             # Project data, modal logic, AI Data Agent simulator
└── README.md                   # Project documentation
```

---

## 🌐 Local Preview & Deployment

### Run Locally:
Open `index.html` directly in any web browser, or launch with Python:
```bash
python -m http.server 8080
```
Then navigate to `http://localhost:8080`.

### Deploying to GitHub Pages or Vercel:
- **GitHub Pages**: Push this repository to GitHub and enable GitHub Pages in repository settings under the `main` branch root.
- **Vercel / Netlify**: Connect your repository to Vercel or Netlify; it deploys instantly with zero configuration.
