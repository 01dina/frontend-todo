# Frontend To-Do List Project - Agent Guidelines

## Project Overview
This is a React TypeScript frontend application for a to-do list application, built with Vite for fast development and optimized builds.

## Tech Stack
- **Framework**: React 19.1.1
- **Language**: TypeScript
- **Build Tool**: Vite 7.1.7
- **Linting**: ESLint with React hooks and refresh plugins
- **Package Manager**: npm

## Project Structure
```
frontend-todo/
├── public/                 # Static assets
│   └── vite.svg
├── src/                    # Source code
│   ├── assets/            # Images, icons, etc.
│   ├── App.tsx            # Main application component
│   ├── App.css            # Application styles
│   ├── index.css          # Global styles
│   └── main.tsx           # Application entry point
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite configuration
└── eslint.config.js       # ESLint configuration
```

## Development Guidelines

### Code Style
- Use TypeScript for all new files
- Follow React functional component patterns with hooks
- Use proper TypeScript types and interfaces
- Follow ESLint rules and fix any linting errors
- Use meaningful component and variable names

### Component Structure
- Create reusable components in the `src/components/` directory
- Use proper prop typing with TypeScript interfaces
- Implement proper error boundaries where appropriate
- Follow React best practices for state management

### Styling
- Use CSS modules or styled-components for component-specific styles
- Maintain consistent design patterns
- Ensure responsive design for mobile and desktop
- Follow accessibility guidelines (WCAG)

### State Management
- Use React hooks (useState, useEffect, useContext) for local state
- Consider using Context API for global state if needed
- Implement proper state updates and side effects

### API Integration
- Create service functions in `src/services/` for API calls
- Use proper error handling for network requests
- Implement loading states for better UX
- Type all API responses with TypeScript interfaces

## Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## Development Workflow
1. Create feature branches for new functionality
2. Write TypeScript code with proper typing
3. Test components in development mode
4. Run linting before committing
5. Build and test production bundle

## File Naming Conventions
- Components: PascalCase (e.g., `TodoList.tsx`)
- Utilities: camelCase (e.g., `todoHelpers.ts`)
- Types: PascalCase (e.g., `TodoTypes.ts`)
- CSS: kebab-case (e.g., `todo-list.css`)

## Dependencies to Consider Adding
- UI component library (Material-UI, Chakra UI, or Ant Design)
- State management (Redux Toolkit, Zustand, or Context API)
- HTTP client (Axios or fetch wrapper)
- Form handling (React Hook Form)
- Date/time utilities (date-fns or dayjs)
- Testing library (React Testing Library, Jest)

## Notes for AI Agents
- Always read this file first before making changes
- Follow the established patterns and conventions
- Maintain TypeScript strict mode compliance
- Ensure all new code is properly typed
- Test changes in development mode before suggesting production builds
- Consider accessibility and responsive design in all implementations
