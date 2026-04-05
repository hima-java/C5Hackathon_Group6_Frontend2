# Frontend Architecture

## Overview

The LangGraph Research Assistant Frontend is a React-based web application that provides a user interface for submitting research queries to the backend API. It handles form input, file uploads, API communication, and result display.

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        React Application                             │
├─────────────────────────────────────────────────────────────────────┤
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │                    Components Layer                              │ │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐        │ │
│  │  │   Layout     │  │  Research     │  │   Common     │        │ │
│  │  │  (Header)    │  │  Assistant    │  │  Components  │        │ │
│  │  └──────────────┘  └──────────────┘  └──────────────┘        │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                    │                                  │
│                                    ▼                                  │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │                    Hooks Layer                                   │ │
│  │  ┌──────────────────────────────────────────────────────────┐  │ │
│  │  │                    useResearch Hook                        │  │ │
│  │  │  - State management (query, keys, files, result)         │  │ │
│  │  │  - Form validation                                         │  │ │
│  │  │  - API calls                                               │  │ │
│  │  └──────────────────────────────────────────────────────────┘  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
│                                    │                                  │
│                                    ▼                                  │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │                     API Layer                                    │ │
│  │  ┌──────────────────────────────────────────────────────────┐  │ │
│  │  │              researchApi (Axios Instance)                 │  │ │
│  │  │  - Base URL configuration                                  │  │ │
│  │  │  - Interceptors                                            │  │ │
│  │  │  - Endpoints: health, investigate                         │  │ │
│  │  └──────────────────────────────────────────────────────────┘  │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────────┐
│                      FastAPI Backend                                 │
│  ┌─────────────────────────────────────────────────────────────────┐ │
│  │  POST /api/investigate                                         │ │
│  │  - query: Research question                                    │ │
│  │  - openrouter_api_key: LLM API key                             │ │
│  │  - tavily_api_key: Web search key (optional)                   │ │
│  │  - max_hops: Retrieval iterations                              │ │
│  │  - files: PDF uploads                                          │ │
│  └─────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

## Component Design

### 1. Layout Component (`src/components/layout/Layout.js`)

Provides the main application shell:
- Header with title
- Main content area
- Responsive container

### 2. Research Assistant Page (`src/pages/ResearchAssistant.js`)

Main page component that includes:
- Research query input (textarea)
- API key inputs (OpenRouter, Tavily)
- Max hops selector (dropdown)
- PDF file upload (multiple files)
- Submit and reset buttons
- Results display (Report, Analysis, Insights, Sources)

### 3. Custom Hook: useResearch (`src/hooks/useResearch.js`)

Manages all state and logic for the research form:
- **State**:
  - `query`: Research question
  - `openRouterKey`: OpenRouter API key
  - `tavilyKey`: Tavily API key
  - `maxHops`: Retrieval iterations (1-4)
  - `files`: Selected PDF files
  - `loading`: Loading state
  - `error`: Error message
  - `result`: API response data

- **Methods**:
  - `submitResearch()`: Validates and submits form
  - `resetForm()`: Clears all fields

### 4. API Client (`src/api/researchApi.js`)

Axios-based HTTP client with:
- Base URL from environment variable
- Response interceptors for error handling
- Endpoints: `health`, `investigate`

### 5. Utility Functions (`src/utils/helpers.js`)

Helper functions:
- `formatMarkdown()`: Convert newlines to `<br/>`
- `extractErrorMessage()`: Parse error from response
- `getFileSummary()`: Generate file count summary

## Data Flow

### 1. User Input Flow

```
User fills form
    │
    ▼
useResearch hook captures state
    │
    ▼
User clicks "Run investigation"
    │
    ▼
submitResearch() validates inputs
    │
    ▼
Creates FormData with all fields
    │
    ▼
Calls investigate() from researchApi
```

### 2. API Request Flow

```
researchApi.investigate(formData)
    │
    ▼
axios.post('/investigate', formData)
    │
    ▼
FastAPI Backend processes request
    │
    ▼
Returns {report, analysis, insights, sources}
    │
    ▼
useResearch hook updates result state
    │
    ▼
ResearchAssistant renders results
```

### 3. Error Handling Flow

```
API Error
    │
    ▼
Axios interceptor catches error
    │
    ▼
extractErrorMessage() parses response
    │
    ▼
useResearch hook sets error state
    │
    ▼
Alert component displays error
```

## State Management

Using React's built-in hooks:

| Hook | Purpose |
|------|---------|
| `useState` | Local component state |
| `useCallback` | Memoized callback functions |
| `useEffect` | Side effects (none currently) |

## Styling Strategy

### CSS Architecture

- **Global styles**: `src/styles/index.css`
- **Component styles**: `src/pages/ResearchAssistant.css`
- **No CSS-in-JS**: Pure CSS for simplicity

### Design System

| Element | Style |
|---------|-------|
| Primary color | `#667eea` (gradient) |
| Secondary color | `#764ba2` |
| Card border radius | `12px` |
| Font | System fonts |

## Configuration

### Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_RESEARCH_API_URL` | `http://localhost:8000/api` | Backend API base URL |

### Build Configuration

From `package.json`:
- Node.js 18+
- React Scripts 5.0.1
- Build output: `build/` directory

## Security Considerations

1. **API Keys**: Stored in component state, not localStorage
2. **Form Data**: Sent via POST, never in URL
3. **CORS**: Handled by backend
4. **XSS Prevention**: React escapes HTML by default (using `dangerouslySetInnerHTML` cautiously)

## Performance Optimization

1. **Code Splitting**: React Router lazy loading (if routes expand)
2. **Memoization**: `useCallback` for event handlers
3. **API Interceptors**: Shared error handling

## Testing Strategy

### Unit Tests
- Hook behavior (`useResearch`)
- Utility functions (`helpers.js`)
- Component rendering

### Integration Tests
- API client calls (mocked)
- Form submission flow

### Test Structure

```
src/
├── __tests__/
│   ├── hooks/
│   │   └── useResearch.test.js
│   ├── utils/
│   │   └── helpers.test.js
│   └── components/
│       └── ResearchAssistant.test.js
```

## Browser Support

| Browser | Version |
|---------|---------|
| Chrome | Last 1 version |
| Firefox | Last 1 version |
| Safari | Last 1 version |
| Edge | Last 1 version |

## Future Enhancements

1. **Authentication**: User login/register
2. **History**: Save previous research queries
3. **Export**: Download reports as PDF/Markdown
4. **Real-time**: WebSocket for progress updates
5. **Dark Mode**: Theme toggle
