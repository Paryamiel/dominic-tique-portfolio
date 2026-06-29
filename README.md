# Dominic Tique — Personal Portfolio Profile

## Description

A professional personal portfolio website originally built with vanilla HTML, CSS, and JavaScript. This branch (**feature/react-vercel-migration**) converts the entire project into a **React** application using **Vite** as the build tool, deployed and hosted on **Vercel**.

The website features a sleek **black and red motif** with a modern, minimalist design aesthetic. It includes scroll-triggered reveal animations, animated stat counters, a responsive mobile navigation, dynamic project filtering, a contact form powered by **Web3Forms** email API, and a smooth user experience across all screen sizes.

## Purpose

This portfolio was created to:

- **Establish a professional online presence** that highlights technical skills and project experience.
- **Serve as a living resume** for potential OJT (On-the-Job Training) employers and collaborators.
- **Demonstrate front-end development proficiency** through the website's own design and implementation.
- **Document my academic journey** including leadership roles and key projects.
- **Showcase integration with external APIs** (Web3Forms) and modern tooling (React, Vite, Vercel).

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| **React 19** | Component-based UI library |
| **Vite 8** | Build tool and development server |
| **Web3Forms API** | Cloud email service for contact form |
| **Vercel** | Deployment and hosting platform |
| **GitHub** | Version control and source code management |
| **Google Fonts** | Inter + JetBrains Mono typography |

## Project Structure

```
dominic-tique-portfolio/
├── public/
│   └── profile.png          # Profile image (static asset)
├── src/
│   ├── components/
│   │   ├── About.jsx         # Bio and animated statistics
│   │   ├── BackToTop.jsx     # Floating scroll-to-top button
│   │   ├── Contact.jsx       # Web3Forms contact form with validation
│   │   ├── Footer.jsx        # Site footer
│   │   ├── Hero.jsx          # Hero section with particles
│   │   ├── Loader.jsx        # Loading screen animation
│   │   ├── Navbar.jsx        # Responsive navigation bar
│   │   ├── Projects.jsx      # Filterable project cards
│   │   ├── RevealOnScroll.jsx # Intersection Observer wrapper
│   │   ├── ScrollProgress.jsx # Scroll progress bar
│   │   ├── Skills.jsx        # Categorized skill tags
│   │   └── TechStack.jsx     # Tech stack grid section
│   ├── App.jsx             # Root component
│   ├── main.jsx            # React entry point
│   └── index.css           # Global styles
├── .env                  # Environment variables (GIT IGNORED)
├── .env.example          # Environment variable template
├── .gitignore            # Git ignore rules
├── index.html            # Vite HTML entry point
├── package.json          # Dependencies and scripts
├── vite.config.js         # Vite configuration
└── README.md             # This file
```

## Features

- **React Components** — All sections converted into modular, reusable React components
- **Loading Screen** — Animated SVG ring spinner with fade-out transition
- **Scroll Progress Bar** — Red gradient progress indicator fixed at the top
- **Hero Floating Particles** — CSS-animated particles generated via React useMemo
- **Project Filtering** — Dynamic filter tabs (All, Java, Web Dev, Design) using React state
- **Animated Stat Counters** — Intersection Observer + requestAnimationFrame in React
- **Scroll Reveal Animations** — Reusable RevealOnScroll wrapper component
- **Contact Form (Web3Forms)** — Full form with real-time validation, character counter, loading states, success/error feedback
- **Environment Variables** — API key stored securely in `.env` (not committed to Git)
- **Back-to-Top Button** — Floating button with scroll-aware visibility
- **Fully Responsive** — Mobile hamburger menu, responsive grid layouts

## Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
|----------|-------------|
| `VITE_WEB3FORMS_KEY` | Your Web3Forms access key from [web3forms.com](https://web3forms.com/) |

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/Paryamiel/dominic-tique-portfolio.git
cd dominic-tique-portfolio

# Checkout this branch
git checkout feature/react-vercel-migration

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your Web3Forms access key

# Start development server
npm run dev
```

### Build for Production

```bash
npm run build
npm run preview
```

## Deployment on Vercel

This project is configured for one-click deployment on Vercel:

1. Push this branch to GitHub
2. Go to [vercel.com](https://vercel.com) and import the repository
3. Select the `feature/react-vercel-migration` branch
4. Vercel auto-detects Vite — no configuration needed
5. Add `VITE_WEB3FORMS_KEY` in Vercel Project Settings → Environment Variables
6. Deploy

## Git Branching

| Branch | Description |
|--------|-------------|
| `main` | Original static HTML/CSS/JS portfolio (Midterm Activity 1) |
| `feature/improved-profile` | Enhanced with Web3Forms contact form (Midterm Activity 2) |
| `feature/react-vercel-migration` | Full React + Vite conversion, deployed on Vercel |

## Author

**Ramiel Angelo Dominic Tique**
4th-Year Computer Science Student
Front-End Developer | Aspiring Full-Stack Developer

## License

This project is for educational and portfolio purposes.
