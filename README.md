# R-seeds Landing Page

A modern, responsive landing page for R-seeds - a platform connecting RCA graduates with global donors to showcase innovations and drive Africa's tech growth.

## Features

- **Modern Design**: Clean, professional UI with green color scheme
- **Fully Responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Component-Based Architecture**: Modular React components for easy maintenance
- **TypeScript**: Type-safe code for better developer experience
- **Tailwind CSS**: Utility-first CSS framework for rapid styling

## Sections

1. **Header**: Navigation bar with logo, menu items, and CTA buttons
2. **Hero Section**: Main heading with call-to-action buttons
3. **Download App Section**: App store download buttons with phone mockups
4. **What We Offer**: Infographic showing platform benefits
5. **Explore Projects**: Project cards showcasing featured innovations
6. **Testimonials**: Carousel of donor and graduate testimonials
7. **Join Innovation Movement**: Final CTA section
8. **Footer**: Links, newsletter signup, and company information

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 14**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **React 18**: UI library

## Project Structure

```
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── DownloadApp.tsx # App download section
│   ├── WhatWeOffer.tsx # Services section
│   ├── ExploreProjects.tsx # Projects showcase
│   ├── Testimonials.tsx # Testimonials carousel
│   ├── JoinInnovation.tsx # CTA section
│   └── Footer.tsx      # Footer component
└── tailwind.config.ts  # Tailwind configuration
```

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    light: "#90EE90",
    DEFAULT: "#228B22",
    dark: "#006400",
  },
}
```

### Content

Update component files in the `components/` directory to modify content and styling.

## License

2025 R-seeds. All rights reserved.

