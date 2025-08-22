# Running Log Client

A modern Next.js frontend application for the Running Log Service. This application provides a beautiful, responsive interface for tracking running activities with real-time statistics and search functionality.

## Features

- **Add New Runs**: Form with date, title, distance (km/mi), and description
- **Real-time Statistics**: Total, last 7 days, and current month distance summaries
- **Search & Filter**: Search through your running history
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Clean, intuitive interface built with Tailwind CSS

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React hooks with custom hooks

## Prerequisites

- Node.js 18+ 
- npm or yarn
- Running Log Service backend (Go microservice)

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8080/api
   ```

3. **Start the Backend Service**
   Make sure your Go microservice is running on `http://localhost:8080`

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

5. **Open in Browser**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── app/                    # Next.js app router
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main page component
├── components/             # React components
│   ├── AddRunForm.tsx     # Form for adding new runs
│   ├── SummaryStats.tsx   # Statistics display
│   ├── RunsList.tsx       # List of running entries
│   └── index.ts           # Component exports
├── hooks/                  # Custom React hooks
│   └── useRunningLog.ts   # Running log state management
├── services/               # API services
│   └── api.ts             # HTTP client for backend
└── types/                  # TypeScript type definitions
    └── running.ts         # Running log data types
```

## API Integration

The frontend integrates with the Running Log Service backend through the following endpoints:

- `GET /api/runs` - Fetch all runs
- `POST /api/runs` - Create new run
- `PUT /api/runs/{id}` - Update existing run
- `DELETE /api/runs/{id}` - Delete run
- `GET /api/runs/summary` - Get summary statistics

## Development

- **TypeScript**: Full type safety with interfaces matching backend models
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Loading indicators and skeleton screens
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler

## Future Enhancements

- **Edit Functionality**: Inline editing of existing runs
- **Data Export**: CSV/JSON export capabilities
- **Charts & Analytics**: Visual representation of running progress
- **User Authentication**: Multi-user support
- **Offline Support**: Service worker for offline functionality
- **Mobile App**: React Native or PWA capabilities

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is part of the Running Log Service prototype.
