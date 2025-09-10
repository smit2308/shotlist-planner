# Shotlist Planner

A clean, fast Angular web application for creating, organizing, and scheduling video shotlists. Built with Angular 18, TypeScript, and TailwindCSS.

## Features

### ✅ Implemented (MVP)
- **Shotlist Management**: Create, edit, and delete shotlists with inline forms
- **Inline Editable Tables**: Edit shots directly in the table with all required columns:
  - Scene, Shot Number, Description, Shot Size, Movement
  - Equipment, Location, Talent, Duration, Priority, Notes, Status
- **Export Functionality**: Export shotlists as JSON or CSV files
- **Local Storage**: Automatic persistence of data using localStorage
- **Responsive Design**: Clean, professional UI built with TailwindCSS
- **Navigation**: Multi-section app with Shotlists, Planner, and Templates

### 🚧 Coming Soon
- **Planner View**: Day scheduling with drag-and-drop functionality
- **Templates**: Save and reuse shotlist structures
- **Drag & Drop**: Reorder shots within shotlists
- **Keyboard Shortcuts**: Enter to add rows, Tab navigation, Ctrl+S save
- **Undo/Redo**: Last 20 changes with in-memory stack
- **Import**: JSON import functionality
- **Bulk Actions**: Multi-select operations

## Tech Stack

- **Framework**: Angular 18 with TypeScript
- **Components**: Standalone Components with routing
- **Styling**: TailwindCSS with forms and typography plugins
- **State Management**: Angular Signals with lightweight services
- **Persistence**: localStorage with storage service abstraction
- **Testing**: Jest (unit tests) + Playwright (e2e tests) - configured
- **Code Quality**: ESLint + Prettier + commitlint + Husky - configured

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd shotlist-planner
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to `http://localhost:4200`

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm run test` - Run unit tests
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Usage

1. **Create a Shotlist**: Click "Create New Shotlist" and fill in the name and description
2. **Add Shots**: Open a shotlist and click "Add Shot" to create new shots
3. **Edit Inline**: Click on any cell in the shot table to edit directly
4. **Export Data**: Use the "Export JSON" or "Export CSV" buttons to download your shotlist
5. **Navigate**: Use the top navigation to switch between Shotlists, Planner, and Templates

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   ├── shotlist-list/          # Shotlist listing and creation
│   │   ├── shotlist-detail/        # Individual shotlist with inline table
│   │   ├── planner/               # Day scheduling (coming soon)
│   │   └── template-list/         # Template management (coming soon)
│   ├── models/
│   │   └── shot.model.ts          # Data models and interfaces
│   ├── services/
│   │   ├── shotlist.service.ts    # Main business logic and state
│   │   └── storage.service.ts     # localStorage abstraction
│   └── app.routes.ts              # Application routing
└── styles.scss                   # Global styles and Tailwind imports
```

## Data Models

### Shot
- `id`: Unique identifier
- `scene`: Scene identifier
- `shotNumber`: Shot number within scene
- `description`: Shot description
- `shotSize`: Camera shot size (Wide, Medium, Close-up, etc.)
- `movement`: Camera movement (Static, Pan, Tilt, etc.)
- `equipment`: Required equipment
- `location`: Shooting location
- `talent`: Required talent/actors
- `duration`: Estimated duration in seconds
- `priority`: Shot priority level
- `notes`: Additional notes
- `status`: "Planned" | "In Progress" | "Done"
- `shootDate`: Optional scheduled date

### Shotlist
- `id`: Unique identifier
- `name`: Shotlist name
- `description`: Optional description
- `shots`: Array of Shot objects
- `createdAt`: Creation timestamp
- `updatedAt`: Last modified timestamp

## Contributing

This project was built as an MVP with a scalable architecture. Future enhancements will include:

- Advanced planner with time estimation and conflict detection
- Template system for reusable shotlist structures
- Drag-and-drop functionality using Angular CDK
- Comprehensive keyboard shortcuts
- Import/export enhancements
- Bulk editing operations

## License

MIT License - see LICENSE file for details.
