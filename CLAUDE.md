# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a personal portfolio website built with React 19, TypeScript, and Vite. It's currently based on the default Vite + React + TypeScript template and appears to be in early development stages.

## Development Commands

- `npm run dev` - Start development server with hot module replacement
- `npm run build` - Build for production (runs TypeScript compiler then Vite build)
- `npm run lint` - Run ESLint to check code quality
- `npm run preview` - Preview the production build locally

## Project Structure

```
src/
├── App.tsx          # Main React component
├── main.tsx         # React app entry point
├── App.css          # Component-specific styles
├── index.css        # Global styles
├── assets/          # Static assets (images, etc.)
└── vite-env.d.ts    # Vite type definitions

public/              # Public assets served directly
├── vite.svg         # Vite logo
```

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite 7.x
- **Linting**: ESLint with React-specific rules
- **Styling**: Tailwind CSS with custom color scheme
- **Theme**: Dark/Light mode toggle with custom purple color palette

## Key Configuration Files

- `vite.config.ts` - Vite configuration with React plugin
- `tsconfig.json` - Main TypeScript configuration
- `tsconfig.app.json` - App-specific TypeScript settings
- `tsconfig.node.json` - Node.js-specific TypeScript settings
- `eslint.config.js` - ESLint configuration with React rules

## Project Structure

```
src/
├── components/          # React components
│   ├── ThemeProvider.tsx   # Dark/light theme context
│   ├── Header.tsx          # Navigation header
│   ├── Hero.tsx            # Hero section with intro
│   ├── Experience.tsx      # Work experience section
│   ├── Volunteer.tsx       # Volunteer experience section
│   ├── Education.tsx       # Education and skills section
│   └── Contact.tsx         # Contact information section
├── App.tsx              # Main app component
├── main.tsx             # React app entry point
└── index.css            # Global styles with Tailwind

tailwind.config.js       # Tailwind configuration with custom colors
```

## Development Notes

- Portfolio website for Wa Wa Lwin, Full Stack Software Developer
- Features dark/light theme toggle with custom purple color scheme
- Responsive design using Tailwind CSS
- Smooth scrolling navigation between sections
- Image placeholders for work samples (to be replaced with actual images)
- Uses custom primary color palette (purple shades) and dark theme colors