# Zivi Farms Website

Welcome to the **Zivi Farms Website** repository! This is the official frontend repository for the Zivi Farms landing page and web platform. It showcases our ecosystem, including our MushVision App, hardware devices, and agricultural impact.

## 🚀 Tech Stack

This project is built using modern web development tools to ensure performance and developer experience:

- **Framework:** [React](https://reactjs.org/) (Functional Components, Hooks)
- **Build Tool:** [Vite](https://vitejs.dev/) - Lightning fast hot module replacement (HMR) and optimized builds
- **Styling:** CSS (`index.css` for global styles and Tailwind/Vanilla CSS configurations)
- **Linting:** [Oxlint](https://oxc.rs/docs/guide/usage/linter.html) (Check `.oxlintrc.json` for rules)

---

## 📂 Project Structure

Understanding the repository structure is crucial for any new team member. Here is a high-level overview of the workspace:

```text
zivifarms-react/
├── public/                 # Static files (served at the root path `/`)
│   ├── assets/             # Images, static PDFs, etc.
│   ├── videos/             # Video assets used across the site
│   ├── favicon.svg         # Tab icon
│   └── icons.svg           # Global SVG icons
│
├── src/                    # Primary Source Code
│   ├── components/         # Reusable React components (UI building blocks)
│   │   ├── Layout: Navbar.jsx, Footer.jsx, GlowLayer.jsx
│   │   ├── Sections: Hero.jsx, WhatWeDo.jsx, HowItWorks.jsx, Impact.jsx
│   │   ├── Products: MushVisionApp.jsx, HardwareDevice.jsx, Platform.jsx
│   │   └── Company: careers.jsx, Contact.jsx, Ecosystem.jsx, etc.
│   │
│   ├── hooks/              # Custom React hooks (e.g., `useReveal.js` for scroll animations)
│   │
│   ├── pages/              # High-level page components (Routing level)
│   │   ├── Home.jsx        # Main landing page
│   │   └── Legal.jsx       # Terms & Conditions / Privacy Policy page
│   │
│   ├── App.jsx             # Main application component & routing setup
│   ├── main.jsx            # React application entry point (DOM rendering)
│   └── index.css           # Global CSS and utility classes
│
├── .gitignore              # Files ignored by Git
├── .oxlintrc.json          # Oxlint configuration
├── package.json            # Project metadata, scripts, and dependencies
└── vite.config.js          # Vite configuration
```

---

## 💻 Local Setup & Development

Follow these steps to get the project running on your local machine.

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed on your machine (v18+ recommended).

### 1. Install Dependencies
Clone the repository and install all required NPM packages:
```bash
npm install
```

### 2. Start the Development Server
Run the Vite development server. This provides hot-reloading so you can see your changes instantly:
```bash
npm run dev
```
By default, the app will run at `http://localhost:5173/`.

### 3. Build for Production
When you are ready to deploy or want to test the production build locally:
```bash
npm run build
```
The optimized, production-ready files will be generated inside a `dist/` folder.

---

## 🤝 Contribution Guidelines

To keep our codebase clean, readable, and maintainable, please follow these team standards:

1. **Branching Strategy:**
   - Create a new branch for every feature or bug fix: `feature/your-feature-name` or `bugfix/issue-description`.
   - Never push directly to `main`.
2. **Components:**
   - Keep components modular. If a component grows too large, break it down into smaller sub-components.
   - Place any section-specific components inside the `src/components/` directory.
3. **Styling & Animations:**
   - We use custom hooks like `useReveal.js` for scroll and visibility animations.
   - Add global utility styles to `index.css`.
4. **Linting:**
   - Ensure your code passes linting checks before creating a Pull Request.

## 📞 Support
If you have any questions regarding the repository setup or architecture, reach out to the engineering team. Happy coding!
