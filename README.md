# Aadrila AI – Company Website

A modern, responsive company website built with React.js to showcase Aadrila AI's company profile, services, and digital presence.

## 📌 Project Overview

Aadrila AI is a company website designed to establish an online presence and present company-related information through a modern and engaging user interface.

The website focuses on a clean layout, interactive visual elements, and responsive design to provide a smooth browsing experience across different devices.

## 🚀 Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | UI animations |
| React Router DOM | Client-side routing |
| Vite | Development server and build tooling |

## ✨ Key Highlights

- Component-based architecture using React.js.
- Responsive user interface.
- Utility-first styling with Tailwind CSS.
- Animated UI interactions.
- Interactive content presentation.
- Reusable React components.

## 🌐 Live Demo
**Visit Website:** [Aadrila AI](https://landing-page-1-ankit.vercel.app/)

## 📸 Screenshots
### Homepage
![Homepage](docs/screenshots/homebanner.jpg)

### AboutPage
![AboutPage](docs/screenshots/about.jpg)

## 📂 Project Structure

```text
aadrila-ai/
│   ├── docs/
│   │   └── screenshots/
│   │       ├── about.jpg
│   │       └── homebanner.jpg
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── animations/
│   │   │   ├── animateReveal.js
│   │   │   ├── fadeUp.js
│   │   │   ├── headingAnimation.js
│   │   │   ├── index.js
│   │   │   └── responsiveAnimations.js
│   │   ├── assets/
│   │   │   ├── fonts/
│   │   │   │   ├── Manrope-VariableFont_wght.ttf
│   │   │   │   ├── RadioCanadaBig-Italic-VariableFont_wght.ttf
│   │   │   │   ├── RadioCanadaBig-VariableFont_wght.ttf
│   │   │   │   ├── Raleway-Italic-VariableFont_wght.ttf
│   │   │   │   └── Raleway-VariableFont_wght.ttf
│   │   │   ├── icons/
│   │   │   │   ├── abstract-bg.jpg
│   │   │   │   ├── abstract-blue-background-with-dynamic-shape 1.svg
│   │   │   │   ├── circle-bg-1.svg
│   │   │   │   ├── dots.svg
│   │   │   │   ├── Healthcare_Icon.svg
│   │   │   │   ├── Insurance_Icon.svg
│   │   │   │   ├── Lending_Icon.svg
│   │   │   │   ├── Logo.svg
│   │   │   │   ├── test.png
│   │   │   │   └── Vision_Icon.svg
│   │   │   ├── images/
│   │   │   │   ├── About us Section.jpg
│   │   │   │   ├── Blue-Side-Banner-1.jpg
│   │   │   │   ├── Blue-Side-Banner-2.jpg
│   │   │   │   ├── Blue-Side-Banner-3.jpg
│   │   │   │   ├── Doc.jpg
│   │   │   │   ├── Doc.png
│   │   │   │   ├── Invoice.jpg
│   │   │   │   ├── Invoice.png
│   │   │   │   ├── License.jpg
│   │   │   │   ├── License.png
│   │   │   │   ├── slide1.jpg
│   │   │   │   ├── slide2.jpg
│   │   │   │   ├── slide3.jpg
│   │   │   │   ├── Team_member_1.svg
│   │   │   │   ├── Team_member_2.svg
│   │   │   │   ├── Team_member_3.svg
│   │   │   │   └── Website.jpg
│   │   │   └── index.js
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── BlogCarousel.jsx
│   │   │   │   ├── CoverflowCarousel.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   ├── Header.jsx
│   │   │   │   ├── Hero.jsx
│   │   │   │   ├── Industries.jsx
│   │   │   │   ├── IndustryCard.jsx
│   │   │   │   ├── ProductFeatureBlock.jsx
│   │   │   │   ├── Products.jsx
│   │   │   │   └── TeamCarousel.jsx
│   │   │   ├── sections/
│   │   │   │   ├── AboutHero.jsx
│   │   │   │   ├── AnimatedCarousel.jsx
│   │   │   │   ├── Blogs.jsx
│   │   │   │   ├── ContactSection.jsx
│   │   │   │   ├── Hero.jsx
│   │   │   │   ├── Industries.jsx
│   │   │   │   ├── IndustryCard.jsx
│   │   │   │   ├── ProductFeatureBlock.jsx
│   │   │   │   ├── Products.jsx
│   │   │   │   └── TeamSection.jsx
│   │   │   ├── ui/
│   │   │   │   ├── Anchor.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   └── InputField.jsx
│   │   │   └── index.js
│   │   ├── lib/
│   │   │   └── gsap.js
│   │   ├── pages/
│   │   │   ├── About.jsx
│   │   │   ├── Blog.jsx
│   │   │   ├── ContactUs.jsx
│   │   │   ├── Home.jsx
│   │   │   ├── index.js
│   │   │   ├── Industries.jsx
│   │   │   └── Products.jsx
│   │   ├── routes/
│   │   │   └── AppRouter.jsx
│   │   ├── styles/
│   │   │   └── components.css
│   │   ├── util/
│   │   │   └── ScrollToTop.jsx
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── fonts.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── README.md
│   ├── tailwind.config.js
│   └── vite.config.js
├── .gitignore
├── docs
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── public
├── README.md
├── src
├── tailwind.config.js
└── vite.config.js
```

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js (LTS recommended)
- npm

### 1. Clone the repository

```bash
git clone https://github.com/anksrane/aadrila-ai.git
```

### 2. Navigate to the project directory

```bash
cd aadrila-ai
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will be available at the local URL provided by Vite, typically:

```text
http://localhost:5173
```

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build

```bash
npm run preview
```

## 🧹 Code Quality

Run ESLint to check the project for code quality issues:

```bash
npm run lint
```

## 🛠️ Future Improvements

- Further performance optimization.
- Accessibility improvements.
- Enhanced SEO optimization.
- Additional interactive UI elements.

## 👨‍💻 Author

**Ankit Rane**

Frontend Developer | React.js | UI Engineer

- GitHub: [@anksrane](https://github.com/anksrane)
- Portfolio: [Personal Portfolio](https://ankit-rane-900.vercel.app/)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback.