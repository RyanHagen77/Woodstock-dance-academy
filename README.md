# Woodstock Dance Academy

A modern, elegant website for Woodstock Dance Academy built with React, Vite, and Tailwind CSS.

## Features

- **Public Pages**
  - Home page with hero section and academy philosophy
  - Ballet Program details
  - Class Information with pricing table
  - Instructor profiles
  - Location with map
  - Contact form

- **Admin Dashboard**
  - Student management (add, edit, delete)
  - Class management (add, edit, delete)
  - Enrollment tracking
  - Capacity statistics

## Tech Stack

- React 18
- Vite
- React Router DOM
- Tailwind CSS
- Lucide React (icons)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd woodstock-dance-academy
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open http://localhost:5173 in your browser

### Build for Production

```bash
npm run build
```

The build output will be in the `dist` folder.

## Deployment to Vercel

### Option 1: Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

## Adding Images

Place your images in the `public` folder:

- `public/hero.jpg` - Hero section background (recommended: 1920x1080)
- `public/ballet-header.jpg` - Ballet program page header

## Admin Access

- URL: `/admin`
- Demo Password: `dance2024`

## Customization

### Colors

Edit `tailwind.config.js` to change the gold accent color:

```js
colors: {
  gold: {
    DEFAULT: '#c9a55a',
    dark: '#b8956a',
  }
}
```

### Fonts

The site uses:
- **Cinzel** - Headers (elegant serif)
- **Jost** - Body text (modern sans-serif)

Fonts are loaded from Google Fonts in `index.html`.

## Project Structure

```
woodstock-dance-academy/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   └── Footer.jsx
│   ├── context/
│   │   └── DataContext.jsx
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── HomePage.jsx
│   │   ├── BalletProgramPage.jsx
│   │   ├── ClassInfoPage.jsx
│   │   ├── InstructorsPage.jsx
│   │   ├── LocationPage.jsx
│   │   └── ContactPage.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── vercel.json
```

## License

Private - All rights reserved.
# Woodstock-dance-academy
