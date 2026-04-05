# LangGraph Research Assistant Frontend

A React-based frontend application for the AI-powered research assistant built with LangGraph.

## Features

- **Research Form**: Submit research queries with API keys
- **PDF Upload**: Support for multiple PDF files for RAG context
- **Configurable Hops**: Adjustable retrieval iterations
- **Results Display**: Report, Analysis, Insights, and Sources
- **Responsive Design**: Works on desktop and mobile

## Quick Start

### Installation

```bash
cd C5Hackathon_Group6_FrontEnd

# Install dependencies
npm install
```

### Configuration

Copy `.env.example` to `.env`:

```bash
cp .env.example .env
```

Update the API URL if your backend runs on a different address:
```
REACT_APP_RESEARCH_API_URL=http://localhost:8000/api
```

### Running

```bash
# Development
npm start

# Production build
npm run build
```

The app will be available at `http://localhost:3000`

## Project Structure

```
C5Hackathon_Group6_FrontEnd/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── api/
│   │   └── researchApi.js       # API client
│   ├── components/
│   │   └── layout/
│   │       └── Layout.js        # Main layout
│   ├── hooks/
│   │   └── useResearch.js       # Research form hook
│   ├── pages/
│   │   ├── ResearchAssistant.js
│   │   └── ResearchAssistant.css
│   ├── styles/
│   │   └── index.css            # Global styles
│   ├── utils/
│   │   └── helpers.js           # Utility functions
│   ├── App.js
│   ├── index.js
│   └── index.css
├── .env.example
├── .gitignore
└── package.json
```

## API Integration

The frontend communicates with the backend at `/api/investigate`:

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/health` | GET | Health check |
| `/api/investigate` | POST | Run research |

### Request Format

```javascript
const formData = new FormData();
formData.append('query', 'Your research question');
formData.append('openrouter_api_key', 'your-key');
formData.append('tavily_api_key', 'optional-key');
formData.append('max_hops', 2);
files.forEach(file => formData.append('files', file));
```

### Response Format

```json
{
  "report": "# Executive overview\n\n...",
  "analysis": "## Summary\n\n...",
  "insights": "1. Hypothesis: ...\n2. ...",
  "sources": [
    { "id": "s1", "tool": "wikipedia", "content": "..." }
  ]
}
```

## Tech Stack

- **React 18**: UI framework
- **React Router**: Routing
- **React Bootstrap**: UI components
- **Axios**: HTTP client
- **CSS3**: Styling

## License

MIT
