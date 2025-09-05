# Overview

This is a professional SaaS Review Scraper application built to collect and analyze product reviews from multiple sources including G2, Capterra, and TrustRadius. The application provides a comprehensive web scraping solution with a modern TypeScript-based full-stack architecture, featuring real-time progress tracking, data validation, and enterprise-grade error handling.

The system is designed to handle large-scale review collection operations with configurable scraping options, automated retry mechanisms, and flexible data export capabilities. It serves as a complete platform for SaaS companies and researchers to gather competitive intelligence and market insights from review platforms.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with **React 18** and **TypeScript**, utilizing modern development patterns and tools:
- **UI Framework**: React with functional components and hooks
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design
- **State Management**: TanStack React Query for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
The server-side is implemented as a **Node.js Express** application with TypeScript:
- **Runtime**: Node.js with ES modules
- **Framework**: Express.js with middleware-based architecture
- **API Design**: RESTful endpoints with proper HTTP status codes and error handling
- **Background Processing**: Asynchronous job processing for web scraping tasks
- **Logging**: Custom request/response logging with performance metrics

## Data Storage Strategy
The application uses a dual-storage approach:
- **Development**: In-memory storage implementation for rapid development and testing
- **Production Ready**: Drizzle ORM configured with PostgreSQL support via Neon Database
- **Schema Management**: Type-safe database schemas with automatic migrations
- **Data Models**: Users, Reviews, and Scraping Jobs with comprehensive metadata

## Authentication & Session Management
- **Session Storage**: PostgreSQL-backed sessions using connect-pg-simple
- **User Management**: Secure password handling and user authentication
- **API Security**: Session-based authentication for protected endpoints

## Web Scraping Engine
The core scraping functionality is built with:
- **Multi-Source Support**: G2, Capterra, and TrustRadius integration
- **Rate Limiting**: Built-in delays and retry mechanisms to respect target site policies
- **Data Validation**: Comprehensive validation and sanitization of scraped content
- **Progress Tracking**: Real-time job status and progress reporting
- **Error Recovery**: Automatic retry logic with exponential backoff

## API Design Patterns
- **RESTful Endpoints**: Clean API structure following REST principles
- **Status Management**: Comprehensive job lifecycle management (pending, running, completed, failed, paused)
- **Data Export**: JSON export functionality with filtering capabilities
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Development Infrastructure
- **Type Safety**: End-to-end TypeScript with shared schemas between client and server
- **Code Quality**: ESLint and Prettier configuration for consistent code formatting
- **Build Process**: Separate client and server build pipelines with optimization
- **Hot Reloading**: Vite development server with HMR for rapid development

## Responsive Design
- **Mobile-First**: Tailwind CSS with responsive breakpoints
- **Component Library**: shadcn/ui components for consistent UX across devices
- **Material Icons**: Google Material Icons for intuitive user interface
- **Dark Mode**: Built-in theme switching capability

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting (@neondatabase/serverless)
- **Drizzle ORM**: Type-safe database operations with automatic schema generation
- **PostgreSQL**: Primary data storage with ACID compliance

## UI/UX Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives for complex components
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Shadcn/ui**: Pre-built component library with consistent design patterns
- **Material Icons**: Google's icon system for intuitive user interface elements

## Development Tools
- **Vite**: Next-generation frontend build tool with HMR and optimized bundling
- **TypeScript**: Static type checking for both client and server code
- **React Query**: Powerful data synchronization and caching for React applications
- **Zod**: TypeScript-first schema validation for forms and API data

## Runtime Dependencies
- **Express.js**: Web application framework for Node.js
- **React Hook Form**: Performant forms library with minimal re-renders
- **Date-fns**: Modern JavaScript date utility library
- **Class Variance Authority**: Utility for creating type-safe CSS class variants

## Monitoring & Analytics
- **Replit Integration**: Development environment integration with runtime error handling
- **Custom Logging**: Request/response logging with performance metrics
- **Error Tracking**: Comprehensive error handling and reporting system

The application is architected to be highly maintainable, scalable, and production-ready, with clear separation of concerns between the frontend user interface, backend API, and data persistence layers.