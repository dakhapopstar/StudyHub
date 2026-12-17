# StudyHub — Online Course Catalogue

An educational platform interface where users can find courses, read short descriptions, and save courses that interest them.

## Purpose

StudyHub is a frontend web application designed to help users discover and explore online courses across various categories including Development, Design, Business, Data Science, and Marketing. The platform provides search and filtering capabilities, detailed course information, and a favorites system.

## Features

- **Course Catalog**: Browse 10 courses across multiple categories
- **Search**: Search courses by title
- **Filtering**: Filter courses by category (Development, Design, Business, Data Science, Marketing) and level (Beginner, Intermediate, Advanced)
- **Favorites**: Add and remove courses from favorites with a counter
- **Course Details**: View detailed information about each course in a modal panel
- **Responsive Design**: Mobile-first design that works on mobile, tablet, and desktop
- **Accessibility**: Keyboard navigation, focus states, and proper labels

## Technologies

- **Next.js 16** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **React Hooks** (useState, useMemo) for state management
- **Git** for version control
- **GitHub** for source code hosting
- **Vercel** for deployment

## Local Installation

1. Clone the repository:
```bash
git clone https://github.com/dakhapopstar/StudyHub.git
cd StudyHub
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
studyhub/
├── app/              # Next.js App Router
│   ├── layout.tsx    # Root layout
│   ├── page.tsx      # Main page
│   └── globals.css   # Global styles
├── components/       # React components
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── SearchBar.tsx
│   ├── FilterControls.tsx
│   ├── CourseCard.tsx
│   ├── CourseGrid.tsx
│   ├── CourseDetailsPanel.tsx
│   ├── FavoritesSection.tsx
│   ├── BenefitsSection.tsx
│   ├── FAQSection.tsx
│   └── Footer.tsx
├── data/            # Course data
│   └── courses.ts
├── types/           # TypeScript types
│   └── course.ts
└── public/          # Static assets
```

## Deployment

The project is deployed on Vercel: https://study-hub-one-wheat.vercel.app

## Author

**Tleupbergen Darkhan**
Group: ISUUS-25-3-2
Email: darhantleubergen989@gmail.com

## GitHub Repository

https://github.com/dakhapopstar/StudyHub
