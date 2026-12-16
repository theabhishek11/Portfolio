# Abhishek Kumar — Developer Portfolio

My personal portfolio website, built to showcase my background, technical skills, projects, and ways to get in touch.

**Live website:** [theabhishekkumar.netlify.app](https://theabhishekkumar.netlify.app)

The site is built with React and Vite, with a responsive dark interface, subtle motion, and a cursor-responsive neural network background. Portfolio content is organized in one data file so it is straightforward to update.

## Features

- Responsive layout for desktop, tablet, and mobile
- Sections for introduction, about, skills, projects, education, certifications, coding practice, and contact
- Interactive neural network background and subtle card motion
- Project cards with GitHub and live demo links when URLs are provided
- Contact links that open the visitor's email app; there is no contact form backend
- Optional sections and links stay hidden when their data is empty
- Reduced-motion preferences are supported

## Built with

- React
- Vite
- Tailwind CSS
- Framer Motion
- JavaScript and JSX

## Run locally

Install [Node.js](https://nodejs.org/) if it is not already installed, then open this project folder in VS Code.

```bash
npm install
npm run dev
```

Open the local address printed in the terminal, usually `http://localhost:5173`.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Customize the portfolio

Edit **`src/data/portfolio.js`** to update the portfolio name, role, introduction, about text, availability, contact information, social links, skills, projects, education, certifications, and coding practice details.

Add your profile image at `public/images/profile.jpg` and set `profilePhoto` to `/images/profile.jpg` in the data file. Project images can be added under `public/images/` and referenced by their public path. If an optional image is missing, the project card still displays its built-in preview.

Only add accurate information and real project URLs. A GitHub or live demo button appears only when its corresponding URL is supplied.

## Contact

- Portfolio: [theabhishekkumar.netlify.app](https://theabhishekkumar.netlify.app)

