# HTML Poster Editor

A modern, interactive web application for editing HTML posters visually. Built with Next.js 14, TypeScript, and Tailwind CSS following SOLID design principles.

![HTML Poster Editor](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?style=for-the-badge&logo=tailwindcss)

## 🚀 Features

- **HTML Import**: Upload files or paste HTML content directly
- **720×720 Canvas**: Fixed-size editing area with precise positioning
- **Visual Editing**: Click-to-select, drag-to-move elements
- **Properties Panel**: Edit text, images, colors, fonts, and positioning
- **Element Creation**: Add new text, headings, images, buttons, containers
- **HTML Export**: Download edited posters as complete HTML files
- **Responsive Design**: Clean, modern interface with dark/light theme support

## 📋 Table of Contents

- [Setup Instructions](#setup-instructions)
- [Architecture](#architecture)
- [SOLID Design Principles](#solid-design-principles)
- [Project Structure](#project-structure)
- [Usage Guide](#usage-guide)
- [Known Limitations](#known-limitations)
- [Potential Improvements](#potential-improvements)
- [Contributing](#contributing)

## ⚡ Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn package manager
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd html-poster-editor
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

### Sample Files

The `samples/` directory contains three HTML poster examples:
- `summer-sale-poster.html` - Marketing poster with gradients
- `tech-conference-poster.html` - Professional event poster
- `coffee-menu-poster.html` - Restaurant menu layout

## 🏗️ Architecture

### High-Level Overview

The application follows a **component-based architecture** with clear separation of concerns:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Presentation  │────│   Business      │────│      Data       │
│   Components    │    │     Logic       │    │   Management    │
│                 │    │                 │    │                 │
│ • HtmlImport    │    │ • ElementMgr    │    │ • EditableElem  │
│ • Canvas        │    │ • HtmlParser    │    │ • TypeDefs      │
│ • Properties    │    │ • HtmlExporter  │    │ • State Mgmt    │
│ • Toolbar       │    │ • Sanitizer     │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Core Technologies

- **Next.js 14**: App Router for modern React development
- **TypeScript**: Type safety and developer experience
- **Tailwind CSS**: Utility-first styling with custom design system
- **React Hooks**: State management and lifecycle handling

### Data Flow

1. **Import**: HTML → Sanitization → Parsing → Element Objects
2. **Edit**: User Interaction → Element Manager → State Update → UI Refresh
3. **Export**: Element Objects → HTML Generation → File Download

## 🎯 SOLID Design Principles

The codebase strictly follows SOLID principles for maintainability and extensibility:

### Single Responsibility Principle (SRP)

Each class/component has one clear purpose:

- **`HtmlSanitizer`**: Only handles HTML sanitization
- **`HtmlParser`**: Only converts HTML to element objects
- **`ElementManager`**: Only manages element CRUD operations
- **`HtmlExporter`**: Only handles HTML generation and download
- **`EditableCanvas`**: Only handles canvas rendering and interactions
- **`PropertiesPanel`**: Only handles property editing UI

### Open/Closed Principle (OCP)

- **Element Types**: New element types can be added without modifying existing code
- **Style Properties**: New CSS properties easily integrated
- **Import Sources**: Additional import methods can be added
- **Export Formats**: Multiple export formats supported

### Liskov Substitution Principle (LSP)

- **Element Interface**: All element types implement the same `EditableElement` interface
- **Component Props**: All components accept props via well-defined interfaces
- **Event Handlers**: Consistent callback signatures across components

### Interface Segregation Principle (ISP)

- **Focused Interfaces**: Components only depend on methods they actually use
- **Type Definitions**: Separate interfaces for different concerns (`ElementPosition`, `ElementDimensions`)
- **Prop Interfaces**: Each component has minimal, specific prop requirements

### Dependency Inversion Principle (DIP)

- **Static Methods**: Core utilities are stateless and don't depend on instances
- **Prop Injection**: Components receive dependencies via props
- **Type Abstractions**: Code depends on TypeScript interfaces, not concrete implementations

## 📁 Project Structure

```
html-poster-editor/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Main page component
│   └── globals.css              # Global styles and CSS variables
├── components/                   # React components
│   ├── HtmlPosterEditor.tsx     # Main orchestrating component
│   ├── HtmlImport.tsx           # File upload and paste functionality
│   ├── EditableCanvas.tsx       # 720×720 drag-and-drop canvas
│   ├── PropertiesPanel.tsx      # Element property editor
│   └── Toolbar.tsx              # Action buttons and element creation
├── lib/                         # Business logic utilities
│   ├── htmlSanitizer.ts         # HTML cleaning and security
│   ├── htmlParser.ts            # HTML to element object conversion
│   ├── elementManager.ts        # Element CRUD operations
│   └── htmlExporter.ts          # HTML generation and download
├── types/                       # TypeScript definitions
│   └── editor.ts                # Core interfaces and types
├── samples/                     # Example HTML files
│   ├── summer-sale-poster.html
│   ├── tech-conference-poster.html
│   └── coffee-menu-poster.html
└── Configuration files...
    ├── package.json             # Dependencies and scripts
    ├── next.config.js           # Next.js configuration
    ├── tailwind.config.js       # Tailwind CSS setup
    └── tsconfig.json            # TypeScript configuration
```

## 📖 Usage Guide

### 1. Import HTML

- **File Upload**: Click "Upload HTML File" and select an .html file
- **Paste Content**: Paste HTML directly into the textarea
- **Sample Data**: Click "Load Sample" for quick testing

### 2. Edit Elements

- **Select**: Click any element on the canvas
- **Move**: Drag selected elements to reposition
- **Edit Properties**: Use the right panel to modify:
  - Text content and styling
  - Colors and fonts
  - Dimensions and positioning
  - Images and attributes

### 3. Add New Elements

Use toolbar buttons to add:
- **📝 Text**: Paragraph text elements
- **📰 Heading**: H1-H4 headings
- **🖼️ Image**: Image elements with URL input
- **🔘 Button**: Interactive button elements
- **📦 Container**: Generic div containers

### 4. Export Result

Click **"💾 Export HTML"** to download your edited poster as a complete HTML file.

## ⚠️ Known Limitations

### Technical Constraints

1. **Client-Side Only**: No server-side processing or persistence
2. **Basic HTML Sanitization**: Uses simple DOM manipulation instead of DOMPurify
3. **Limited CSS Support**: Focus on common properties, not all CSS features
4. **No Undo/Redo**: Single state management without history
5. **Canvas Size Fixed**: 720×720 pixels only

### Browser Compatibility

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+
- **Mobile Support**: Limited touch interaction on small screens
- **File API**: Requires browsers with File API support

### Functional Limitations

1. **Complex Layouts**: No grid or flexbox layout tools
2. **Text Editing**: No rich text or inline editing
3. **Image Upload**: Only URL-based images, no file upload
4. **Animation**: No CSS animation or transition support
5. **Responsive Design**: No breakpoint or mobile editing

## 🚀 Potential Improvements

### Short-term Enhancements

1. **DOMPurify Integration**: Proper HTML sanitization library
2. **Undo/Redo System**: Command pattern for operation history
3. **Keyboard Shortcuts**: Arrow keys for movement, Delete for removal
4. **Grid Snapping**: Snap-to-grid for precise alignment
5. **Copy/Paste Elements**: Duplicate existing elements

### Medium-term Features

1. **Image Upload**: Direct file upload with base64 encoding
2. **Rich Text Editor**: Inline text editing with formatting
3. **Template System**: Predefined poster templates
4. **Export Formats**: PDF, PNG, SVG export options
5. **Collaborative Editing**: Real-time multi-user editing

### Long-term Vision

1. **Backend Integration**: User accounts and cloud storage
2. **Advanced Layouts**: CSS Grid and Flexbox support
3. **Animation Timeline**: Keyframe-based animations
4. **Responsive Canvas**: Multiple breakpoint editing
5. **Plugin Architecture**: Extensible tool system

### Performance Optimizations

1. **Virtual Canvas**: Render only visible elements
2. **Debounced Updates**: Batch property changes
3. **Web Workers**: Background HTML processing
4. **Canvas Caching**: Optimize re-render performance
5. **Lazy Loading**: On-demand component loading

## 🛠️ Development

### Code Style

- **TypeScript**: Strict mode with comprehensive type checking
- **ESLint**: Code linting with Next.js configuration
- **Prettier**: Consistent code formatting
- **Husky**: Pre-commit hooks for quality assurance

### Testing Strategy

```bash
# Unit tests
npm run test

# Component tests
npm run test:components

# E2E tests
npm run test:e2e
```

### Contributing Guidelines

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License. See `LICENSE` file for details.

## 🙏 Acknowledgments

- **Next.js Team**: Amazing React framework
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type safety and developer experience
- **Unsplash**: Sample images for demonstration

---

**Built with ❤️ using modern web technologies and SOLID design principles.**