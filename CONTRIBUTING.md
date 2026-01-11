# Contributing to VideoGalaxy

Thank you for your interest in contributing to VideoGalaxy! This document provides guidelines and best practices for contributing to the project.

## Development Setup

1. Fork and clone the repository
2. Install dependencies: `npm install`
3. Create a `.env.local` file based on `.env.example`
4. Start the development server: `npm run dev`

## Code Style

### TypeScript
- Use TypeScript for all new files
- Enable strict type checking
- Prefer interfaces over types for object shapes
- Use descriptive variable and function names

### React Components
- Use functional components with hooks
- Keep components focused and single-purpose
- Extract reusable logic into custom hooks
- Use proper TypeScript types for props

### Styling
- Use Tailwind CSS utility classes
- Follow mobile-first responsive design
- Maintain consistent spacing and sizing
- Use the project's color palette (purple/blue theme)

### File Organization
```
app/           - Pages, layouts, and API routes
components/    - Reusable UI components
lib/           - Utility functions and helpers
types/         - TypeScript type definitions
public/        - Static assets
```

## Before Submitting

1. **Run linting**: `npm run lint`
2. **Run formatting**: `npm run format`
3. **Test build**: `npm run build`
4. **Type check**: `npx tsc --noEmit`
5. **Test locally**: `npm run dev`

## Commit Guidelines

- Use clear, descriptive commit messages
- Follow conventional commits format:
  - `feat:` - New feature
  - `fix:` - Bug fix
  - `docs:` - Documentation changes
  - `style:` - Code style changes (formatting, etc.)
  - `refactor:` - Code refactoring
  - `test:` - Adding or updating tests
  - `chore:` - Maintenance tasks

Examples:
```
feat: add video quality selection
fix: resolve download timeout issue
docs: update installation instructions
```

## Pull Request Process

1. Create a new branch from `main`
2. Make your changes following the code style guidelines
3. Ensure all checks pass (lint, format, build)
4. Write clear PR description explaining the changes
5. Reference any related issues
6. Wait for code review and address feedback

## Code Review Checklist

- [ ] Code follows project style guidelines
- [ ] TypeScript types are properly defined
- [ ] Components are properly documented
- [ ] No console.log or debug code left
- [ ] Responsive design works on mobile and desktop
- [ ] Performance is considered
- [ ] Accessibility is maintained
- [ ] No security vulnerabilities introduced

## Component Guidelines

### Creating New Components

1. Create component file in `/components` directory
2. Use PascalCase for component names
3. Export as default
4. Add TypeScript props interface

Example:
```typescript
interface VideoCardProps {
  title: string;
  thumbnail: string;
  duration: number;
}

export default function VideoCard({ title, thumbnail, duration }: VideoCardProps) {
  return (
    <div className="rounded-lg bg-white p-4 shadow">
      {/* Component content */}
    </div>
  );
}
```

### Component Best Practices

- Keep components small (< 150 lines)
- Extract complex logic into hooks
- Use semantic HTML elements
- Add proper ARIA labels for accessibility
- Handle loading and error states
- Optimize images with Next.js Image component

## API Route Guidelines

1. Place API routes in `/app/api` directory
2. Use proper HTTP methods (GET, POST, PUT, DELETE)
3. Validate input data
4. Return proper status codes
5. Handle errors gracefully
6. Add TypeScript types for request/response

Example:
```typescript
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Handle request
    return NextResponse.json({ success: true, data: {} });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Error message" },
      { status: 500 }
    );
  }
}
```

## Utility Functions

- Place in `/lib` directory
- Write pure functions when possible
- Add JSDoc comments
- Include TypeScript types
- Keep functions focused and testable

## Questions?

If you have questions about contributing, feel free to:
- Open an issue for discussion
- Check existing issues and PRs
- Review the project documentation

Thank you for contributing to VideoGalaxy! 🚀
