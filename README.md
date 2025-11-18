# Youssef Personal Dashboard – V1

This project implements a personal management dashboard using React,
TailwindCSS and a handful of lightweight UI components inspired by
shadcn/ui. The dashboard contains multiple sections to help you plan
your day, week and month, track your learning and running progress,
manage course work and store your data locally.

## Features

* **Daily Plan** – editable checklist with time blocks and progress bar.
* **Weekly Planner** – set goals for English, psychology, sports, Quran and mental health with completion bars.
* **Monthly Overview** – simple calendar view, milestone tracking and self evaluation widget.
* **English Learning** – vocabulary tracker, speaking/listening/writing logs and CEFR level gauge.
* **Running & Health** – VO₂ max, weekly running distance, heart‑rate zones and training load chart.
* **Quran & Islamic Studies** – Surah progress, weekend study schedule and notes.
* **Psychology Courses** – manage assignments and study minutes for your courses.
* **Settings & Data Storage** – export/import localStorage data as JSON.

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Run the development server**

   ```bash
   npm run dev
   ```

   The app will open on [localhost:5173](http://localhost:5173). When you
   modify files inside `src`, the page reloads automatically.

3. **Build for production**

   ```bash
   npm run build
   ```

   This creates a static production build in the `dist` folder, ready to
   deploy on Netlify or any static hosting platform.

## Dark Mode

Use the **Dark Mode** button in the header to toggle between light and
dark themes. The implementation simply toggles a `dark` class on the
`body` element and leverages Tailwind's dark mode classes.

## Customisation

The project uses tailwind for styling and custom UI components located
under `src/components/ui`. If you wish to swap them for the official
shadcn/ui components, install the library and replace the custom
components accordingly. The current implementation focuses on clarity
and simplicity without external dependencies.

## Exporting and Importing Data

The Settings section allows you to export all data stored in
localStorage as a JSON file. You can import this file later to
restore your state. For security reasons, imported data is not merged
into the current state until the page is refreshed.

---

© 2025 Youssef. All rights reserved.