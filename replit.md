# Overview

This is a full-stack web application built with React and Express that appears to be designed as an AI content creation platform called "CreativeAI Pro". The application provides various AI-powered tools for content creators, including script writing, image generation, social media automation, YouTube SEO optimization, and more. The project uses a modern monorepo structure with shared TypeScript schemas and a component-based frontend architecture.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with a simple switch-based routing system
- **State Management**: TanStack Query (React Query) for server state management with custom query client configuration
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design system
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Animations**: Framer Motion for smooth animations and transitions throughout the interface

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ESModules configuration
- **Development**: tsx for TypeScript execution in development mode
- **Build**: esbuild for production bundling with platform-specific optimizations
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage) that can be easily swapped for database implementations

## Component Structure
The frontend follows a modular component architecture with:
- **Pages**: Route-based page components (home, not-found)
- **Components**: Reusable UI components organized by feature (hero, features, pricing, testimonials, FAQ, footer, navigation)
- **UI Library**: Complete shadcn/ui component system with Radix UI primitives
- **Hooks**: Custom React hooks for mobile detection and toast notifications

## Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema Location**: Shared schema definitions in `/shared/schema.ts`
- **Migration Management**: Drizzle Kit for database migrations and schema management
- **Current Tables**: Users table with id, username, and password fields

## Development Workflow
- **Monorepo Structure**: Single repository with client, server, and shared code
- **Path Aliases**: TypeScript path mapping for cleaner imports (@/, @shared/, @assets/)
- **Hot Reload**: Vite HMR integration with Express middleware for seamless development
- **Build Process**: Separate client and server build processes with static file serving

## Styling and Theming
- **Design System**: Dark theme with purple/blue gradient accents and professional color palette
- **Typography**: Inter font family with multiple weight variants
- **Responsive Design**: Mobile-first approach with breakpoint-based responsive utilities
- **CSS Architecture**: Utility-first with Tailwind CSS and component-specific styling

# External Dependencies

## Database
- **Primary Database**: PostgreSQL (configured via DATABASE_URL environment variable)
- **Connection**: Neon Database serverless driver for PostgreSQL connections
- **Session Storage**: connect-pg-simple for PostgreSQL session storage

## UI and Styling
- **Component Library**: Radix UI for accessible, unstyled component primitives
- **Animation Library**: Framer Motion for declarative animations and micro-interactions
- **Icon System**: Lucide React for consistent iconography throughout the application
- **Form Handling**: React Hook Form with Hookform/resolvers for form validation

## Development Tools
- **Build Tool**: Vite with React plugin and runtime error overlay for development
- **TypeScript Tooling**: tsx for development execution and esbuild for production builds
- **Code Quality**: ESLint and TypeScript compiler for code quality and type checking

## Third-party Integrations
- **Replit Integration**: Vite plugins for Replit-specific development features and error handling
- **Utility Libraries**: 
  - clsx and tailwind-merge for conditional CSS class handling
  - date-fns for date manipulation and formatting
  - nanoid for unique ID generation
  - Various utility libraries for enhanced developer experience