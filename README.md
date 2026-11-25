# VITBIT — Academic Companion & Campus Dashboard

A high-performance, modern React 19 and TypeScript web application built with exact visual and structural fidelity to the reference design (`screen.png`, `DESIGN.md`, and `code.html`).

## 🌟 Highlights & Features

- **Pixel-Perfect Fidelity**: Engineered to replicate the reference mockup layout, modern soft-minimalism card architecture, and brand design tokens (`#0F4C81`, `#0284C7`, `#22D3EE`, etc.).
- **3-Phone 3D Perspective Cascade Showcase**: 
  - Dynamic 3D tilt tracking with smooth transitions.
  - Interactive tap/click to expand any screen into a high-resolution lightbox modal.
- **Interactive Attendance Skip Margin Calculator**:
  - Real-time simulation of classes you can skip or consecutive attendances needed to meet 75%, 80%, or 85% thresholds.
  - Interactive `+` (attend) and `-` (miss) controls with dynamic risk badge shifts (safe emerald vs danger rose).
- **Live Exam & Seating Finder**:
  - Live countdown timer (days, hours, minutes, seconds).
  - Assigned Venue (`AB02 - Room 402`) and Bench Allocation (`Row 9 • Bench C5`).
  - Interactive **Hall Seating Map Modal** displaying the visual floorplan with Row 9 Bench C5 highlighted.
  - Upcoming exam session toggle (FN / AN).
- **Assessment Marks & Weightages Table**:
  - Granular course assessment data with weighted GPA calculation.
  - Seamless toggle between interactive data table and native app screenshots.
  - Interactive **Continuous Assessment Breakdown Modal** featuring CAT-1 (15%), CAT-2 (15%), DA (10%), Quiz (10%) weightages and prospective FAT grade band predictors.
- **Academic Calendar & Day Orders**:
  - Interactive October 2026 calendar widget.
  - Dynamic day order display ("Today: Monday Order"), timetable rotation updates, and exam/holiday alert pills.
- **Screens Showcase**:
  - Curated 4-screen gallery with custom dark-bezel smartphone mockups and lightbox navigation.
- **Direct Download Experience**:
  - Centered hero CTA and bottom download banner.
  - Scannable Android QR code card with one-click link copying.
  - Interactive **Download Modal** with simulated package download, celebratory confetti, and SHA-256 checksum copy.

## 🛠️ Tech Stack

- **Framework**: React 19 + TypeScript
- **Bundler**: Vite 6
- **Styling**: Tailwind CSS with custom Modernist design tokens
- **Typography**: Plus Jakarta Sans & Outfit
- **Icons**: Lucide React
- **Animations & Effects**: CSS 3D transforms, Canvas Confetti

## 🚀 Getting Started

### Development
```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
npm run preview
```
The optimized production bundle will be generated in `/dist`.
