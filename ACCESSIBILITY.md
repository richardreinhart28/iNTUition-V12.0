# ♿ Accessible Task Manager - AI-Powered Accessibility System

An innovative, end-to-end AI-powered task management system with comprehensive accessibility features for users with visual, auditory, motor, and cognitive impairments.

## 🎯 Challenge Addressed

Many digital systems use rigid, one-size-fits-all interfaces that create barriers for people with disabilities. This project solves:

- **Visual Impairments**: High-contrast themes, text scaling, screen reader support
- **Auditory Impairments**: Visual feedback, no reliance on sound-only cues
- **Motor Impairments**: Keyboard-first navigation, voice input/output
- **Cognitive Impairments**: Simplified layouts, AI-guided suggestions, clear language

## ✨ Key Features

### 🎤 Multimodal Interaction

- **Voice Input**: Speak natural commands like "add task", "mark as completed", "show only in progress"
- **Text-to-Speech**: All UI elements can be read aloud with adjustable speech rate
- **Keyboard Navigation**: Full access via Tab, Arrow keys, Enter, Escape
- **Visual Interface**: Traditional click-based interaction for all users

### 🎨 Adaptive Visual Themes

1. **Light Theme** (Default): Clean, comfortable for most users
2. **Dark Theme**: Reduces eye strain in low-light environments
3. **High Contrast**: Maximum visibility with bold black/white/yellow colors
4. **Dyslexia-Friendly**: Custom font (Trebuchet MS), increased letter spacing, line height

### 📏 Adjustable Typography

- Small, Medium, Large, Extra-Large font sizes
- Applied globally across the entire interface
- Saves preferences in local storage

### 🤖 AI Task Assistant

- **Intelligent Suggestions**: Analyzes tasks and provides actionable insights
- **Task Prioritization**: Recommends next task based on urgency and status
- **Productivity Analytics**: Shows completion rates, workload distribution
- **Motivational Support**: Encouraging messages based on progress
- **Task Complexity Estimation**: Predicts time required based on description length

### ♿ ARIA & Semantic HTML

- Proper ARIA labels on all interactive elements
- Semantic HTML (article, section, time, etc.)
- Live regions for dynamic content updates
- Role definitions for complex widgets

### ⌨️ Keyboard Shortcuts

- `Alt+A`: Toggle Accessibility Settings panel
- `Tab`: Navigate between elements
- `Enter`: Activate buttons/submit forms
- `Esc`: Close dialogs and cancel editing
- `Ctrl+Enter`: Quick add task from input field

## 🚀 Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers with voice support

## 📋 Usage Guide

### Adding Tasks

1. **Voice Method**: Click the microphone button (🎤) → Say "add task [name]"
2. **Traditional**: Enter task details in the form and click "Add Task"
3. **Keyboard**: Type details and press `Ctrl+Enter`

### Managing Accessibility

1. Click the wheelchair button (♿) in the bottom-right corner
2. Toggle features on/off:
   - Text-to-Speech
   - Voice Input
   - Choose Visual Theme
   - Adjust Font Size
   - Control Speech Rate
3. Settings are automatically saved

### AI Assistance

1. Click the robot button (🤖) to open AI Assistant
2. View:
   - Motivational message
   - Recommended next task
   - Smart suggestions (overdue tasks, workload issues)
   - Task statistics and completion rates

### Filtering Tasks

- Use checkboxes to show/hide tasks by status
- Voice command: "show only completed" or "filter in progress"
- Keyboard: Tab to filter options and toggle with Space

## 🏗️ Architecture

### Components

**AccessibilityContext.js**

- Global state management for accessibility settings
- Provides `useAccessibility()` hook to all components
- Handles theme, font size, speech settings

**AccessibilityPanel.js**

- Floating UI panel for accessibility controls
- Voice input management
- Theme and font size selectors
- Speech rate adjustment

**VoiceInputService.js**

- Web Speech API wrapper for voice recognition
- Natural language parsing for voice commands
- Command pattern matching (add, delete, filter, mark complete)

**AITaskAssistant.js**

- Task analysis and prioritization algorithm
- Urgency calculation based on due dates
- Productivity suggestions generator
- Complexity estimation from task descriptions

**AIAssistant.js**

- Component for displaying AI-powered insights
- Task statistics and recommendations
- Motivational messaging

### Accessibility Features Implementation

| Feature               | Implementation                           |
| --------------------- | ---------------------------------------- |
| Voice Input           | Web Speech API (SpeechRecognition)       |
| Text-to-Speech        | Web Speech API (SpeechSynthesis)         |
| Screen Reader Support | ARIA labels, semantic HTML, live regions |
| Keyboard Nav          | Event listeners, focus management        |
| High Contrast         | CSS theme class system                   |
| Font Scaling          | CSS custom properties, body classes      |

## 📊 AI Features

### Task Urgency Analysis

```javascript
- Overdue: 100 points
- Critical (due today): 80 points
- High (3-7 days): 60 points
- Medium (1-2 weeks): 30 points
- Low (2+ weeks): 10 points
```

### Smart Suggestions

- Alerts for overdue tasks
- Workload warnings (too many in-progress)
- Completion rate tracking
- Task category detection

### Complexity Scoring

- Simple: < 50 characters, minimal complexity
- Moderate: 50-150 chars with some connectors
- Complex: > 150 chars with multiple clauses

## 🧪 Testing Accessibility

### Screen Reader Testing

```bash
# macOS: VoiceOver
Cmd+F5

# Windows: Narrator
Win+Enter

# Linux: Orca
Alt+Super+O
```

### Keyboard Navigation

1. Press `Tab` to navigate
2. Press `Enter/Space` to activate
3. Use arrow keys for radio/checkbox groups
4. Press `Esc` to exit dialogs

### Voice Commands Test

- "Add task finish project"
- "Mark as completed"
- "Show only in progress"
- "Delete task"
- "Filter completed tasks"

## 🎨 Color Palettes

### Light Theme

- Background: #e5e5e5
- Cards: #ffffff
- Primary: #2970d9 (Blue)
- Accent: #f44336 (Red)

### Dark Theme

- Background: #1e1e1e
- Cards: #2d2d2d
- Text: #e0e0e0
- Primary: #64b5f6

### High Contrast

- Background: #ffffff
- Text: #000000
- Highlights: #ffff00
- Borders: #000000 (3px)

### Dyslexia-Friendly

- Background: #fffacd (Light yellow)
- Font: Trebuchet MS
- Letter-spacing: 0.1em
- Line-height: 1.8

## 📱 Responsive Design

- Optimized for desktop and tablet
- Touch-friendly buttons (min 44x44px)
- Floating action buttons for mobile
- Flexible grid layouts

## 🔒 Privacy & Data

- All data stored locally (localStorage)
- No external API calls required
- Settings persist across sessions
- No tracking or analytics

## 🚦 Browser Requirements

| Feature        | Support              |
| -------------- | -------------------- |
| Web Speech API | Chrome, Edge, Safari |
| localStorage   | All modern browsers  |
| ARIA           | All modern browsers  |
| ES6+           | All modern browsers  |

## 📚 Resources

- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API)
- [Color Contrast Checker](https://webaim.org/resources/contrastchecker/)

## 🤝 Contributing

Ideas for enhancement:

- Advanced AI with backend integration
- Multiple language support
- Eye-tracking controls
- Predictive text input
- Custom gesture recognition
- Integration with assistive devices

## 📄 License

MIT

## 👥 For Support

This system demonstrates that accessibility isn't an afterthought—it's a core feature that benefits everyone. Every person deserves independent, dignified access to digital tools.

---

**Built with ♿ accessibility-first principles**
