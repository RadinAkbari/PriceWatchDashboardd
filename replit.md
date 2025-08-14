# Financial Dashboard Application

## Overview

This is a real-time financial asset dashboard built with React and Express.js that displays live market data for various financial instruments including currencies, commodities, cryptocurrencies, and stocks. The application features interactive charts powered by TradingView widgets and real-time price updates via WebSocket connections.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite as the build tool
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **State Management**: React Query (TanStack Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Real-time Communication**: WebSocket client for live price updates

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Database**: Drizzle ORM configured for PostgreSQL (using Neon Database)
- **Data Storage**: In-memory storage implementation with fallback to database schema
- **Real-time Updates**: WebSocket server using 'ws' library for broadcasting price changes
- **API Design**: RESTful endpoints for asset data retrieval

### Key Components
- **Asset Widgets**: Large and small widget components for displaying financial data
- **TradingView Integration**: Embedded charts for technical analysis
- **Responsive Layout**: Grid-based dashboard with mobile-friendly design
- **Real-time Updates**: Live price feeds with connection status indicators

### Data Layer
- **Schema**: Drizzle schema defining assets table with price, change, and metadata
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database persistence
- **Asset Management**: CRUD operations for financial instruments

### External Dependencies

- **Database**: PostgreSQL via Neon Database serverless platform
- **Charts**: TradingView widget integration for advanced charting
- **UI Framework**: Radix UI primitives for accessible component foundation
- **Real-time Data**: WebSocket protocol for live market updates
- **Fonts**: Google Fonts (Inter, DM Sans, Geist Mono, Architects Daughter, Fira Code)
- **Development Tools**: Replit-specific plugins for development environment integration