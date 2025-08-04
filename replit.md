# Portfolio Website - Developer Showcase

## Overview
This is a modern, responsive portfolio website for a web developer named Naser. The application showcases skills, projects, and provides a contact form for potential clients or collaborators. Built with React and Express, it features smooth animations, a dark theme design, and a full-stack architecture with contact form functionality.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design system using CSS variables for theming
- **UI Components**: shadcn/ui component library built on Radix UI primitives for accessibility
- **State Management**: TanStack Query (React Query) for server state management
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Animations**: Framer Motion for smooth page transitions and scroll-based animations
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Storage**: In-memory storage implementation with interface for future database integration
- **API Design**: RESTful endpoints with proper error handling and validation
- **Development**: Hot module replacement with Vite integration in development mode

### Database Schema
The application defines two main entities:
- **Users**: Basic user structure with username and password fields
- **Contacts**: Contact form submissions with name, email, subject, message, and timestamp
- **ORM**: Drizzle ORM configured for PostgreSQL with schema validation using Zod

### Form Validation and Data Flow
- Client-side validation using Zod schemas shared between frontend and backend
- Server-side validation with proper error responses
- Type-safe data transfer using shared TypeScript interfaces
- Optimistic UI updates with proper error handling

### Development Environment
- **Replit Integration**: Custom Vite plugins for Replit development environment
- **TypeScript**: Strict configuration with path mapping for clean imports
- **ESLint/Prettier**: Code quality and formatting (implied by TypeScript setup)
- **Hot Reload**: Full-stack development with automatic reloading

### UI/UX Design Patterns
- **Design System**: Consistent spacing, typography, and color schemes using CSS custom properties
- **Responsive Design**: Mobile-first approach with breakpoint-based responsive components
- **Accessibility**: Built on Radix UI primitives ensuring WCAG compliance
- **Animation Strategy**: Scroll-triggered animations with Intersection Observer API
- **Component Architecture**: Modular, reusable components with proper prop typing

## External Dependencies

### Core Framework Dependencies
- **@vitejs/plugin-react**: React support for Vite build tool
- **wouter**: Lightweight routing library for single-page applications
- **@tanstack/react-query**: Server state management and caching

### UI and Styling
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **@radix-ui/***: Comprehensive collection of accessible UI primitives
- **framer-motion**: Animation library for React components
- **class-variance-authority**: Utility for creating variant-based component APIs
- **clsx**: Conditional className utility

### Form Handling and Validation
- **react-hook-form**: Performant forms with easy validation
- **@hookform/resolvers**: Validation resolvers for react-hook-form
- **zod**: TypeScript-first schema validation
- **drizzle-zod**: Integration between Drizzle ORM and Zod validation

### Database and ORM
- **drizzle-orm**: TypeScript ORM with excellent type safety
- **@neondatabase/serverless**: Neon database client for serverless environments
- **drizzle-kit**: CLI tools for database migrations and schema management

### Development and Build Tools
- **typescript**: Static type checking for JavaScript
- **tsx**: TypeScript execution environment for Node.js
- **esbuild**: Fast JavaScript bundler for production builds
- **@replit/vite-plugin-***: Replit-specific development tools

### Utility Libraries
- **date-fns**: Modern date utility library
- **nanoid**: Unique ID generator
- **cmdk**: Command palette component
- **embla-carousel-react**: Carousel component for image galleries

### Additional UI Components
- **lucide-react**: Icon library with React components
- **react-icons**: Popular icon libraries as React components
- **input-otp**: OTP input component
- **react-day-picker**: Date picker component
- **vaul**: Drawer component library