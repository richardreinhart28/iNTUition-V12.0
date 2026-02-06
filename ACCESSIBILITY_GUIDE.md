# 🚀 AI-Powered Accessibility Task Manager

An innovative, **end-to-end accessibility system** that adapts to diverse user needs through multimodal interaction, adaptive UI themes, and AI-powered task assistance.

## ✨ Key Features

### 1. **Adaptive Multimodal Interaction**

- **Voice Input with Wake Word Detection** 🎤
  - Say "Hello Inferno" to automatically trigger voice command mode
  - Continuous background listening (when enabled)
  - Natural language command parsing
  - Commands: "Add task...", "Mark as complete", "Delete task", "Show completed tasks"

- **Text-to-Speech Output** 🔊
  - Adjustable speech rate (0.5x - 2x)
  - Audio feedback for all task operations
  - Navigation announcements
  - Encouragement and AI suggestions spoken aloud

- **Manual Voice Control**
  - Click microphone button for traditional voice input
  - Real-time transcript display
  - Command confirmation with audio feedback

### 2. **Dynamic Visual Themes** 🎨

- **Light Theme** (default) - Clean, modern interface
- **Dark Theme** - Reduces eye strain in low-light environments
- **High Contrast Theme** - Maximum visibility for low-vision users (3:1+ WCAG AA contrast)
- **Dyslexia-Friendly Theme** - Special font, spacing, and color palette for dyslexic users

### 3. **Customizable Interface** ⚙️

- **Font Size Options**: Small, Medium, Large, Extra Large
- **Keyboard Navigation**: Full keyboard support with Tab navigation
- **ARIA Labels**: Complete screen reader support
- **Focus Management**: Clear visual focus indicators
- **Semantic HTML**: Proper heading hierarchy and landmarks

### 4. **AI Task Assistant** 🤖

The intelligent assistant provides:

- **Smart Task Recommendations** - Suggests next task based on urgency and status
- **Productivity Insights** - Analyzes workload balance and completion rates
- **Urgency Detection** - Identifies overdue and critical tasks
- **Task Complexity Estimation** - Estimates time required
- **Motivational Messages** - Personalized encouragement
- **Performance Statistics** - Completion rate, task counts, progress visualization

### 5. **Keyboard Shortcuts** ⌨️

- **Alt+A** - Toggle accessibility panel
- **Alt+I** - Open AI assistant
- **Ctrl+Enter** - Add task from any input field
- **Escape** - Close modals and cancel editing
- **Tab** - Navigate through elements
- **Enter** - Activate buttons and confirm actions

## 🏗️ System Architecture

```
src/
├── AccessibilityContext.js          # Global accessibility settings & utilities
├── AccessibilityPanel.js            # Accessibility controls UI
├── AccessibilityPanel.css           # Styling for accessibility panel
├── WakeWordDetection.js             # "Inferno" wake word detection
├── VoiceInputService.js             # Voice recognition & command parsing
├── AITaskAssistant.js               # AI analysis & suggestions
├── AIAssistant.js                   # AI assistant UI component
├── AIAssistant.css                  # Styling for AI panel
├── App.js                           # Main application with accessibility wrapper
├── App.css                          # Responsive, themed styles
├── AddNewTask.js                    # Add task form (accessible)
├── TaskList.js                      # Task display & editing (accessible)
├── FilterTasks.js                   # Filter controls (accessible)
└── index.js                         # Entry point
```

## 🎯 Accessibility Features in Detail

### For Visual Impairments 👁️

- High contrast theme with configurable colors
- Large font size options (up to extra-large)
- Dark mode to reduce eye strain
- ARIA live regions for dynamic content updates
- Screen reader optimizations (semantic HTML, labels, roles)
- Focus indicators with high contrast outlines

### For Motor Impairments 🖱️

- Full keyboard navigation
- Large clickable areas
- Keyboard shortcuts for frequent actions
- No time-limited interactions
- Clear button states (hover, focus, active)
- Voice input as alternative to typing

### For Cognitive Impairments 🧠

- Dyslexia-friendly font (Trebuchet MS)
- Increased letter spacing and line height
- Clear, simple language in UI text
- Consistent layout and navigation
- Motivational feedback and progress indicators
- AI-powered task prioritization
- Reduced visual clutter in simplified theme

### For Auditory Impairments 👂

- All audio information provided as text (captions)
- Visual status indicators for voice operations
- Written command confirmation
- Text transcripts of voice input
- No audio-only information

## 🎤 How to Use the Wake Word System

### Enabling Wake Word Detection

1. Click the accessibility button (♿) in the bottom-right corner
2. Toggle "Wake Word Detection (Say 'Hello Inferno')"
3. Confirm audio permissions in your browser
4. The system will start listening for the wake word

### Using Voice Commands

Once wake word detection is enabled, just say:

- **"Hello Inferno"** to activate
- Then give your command naturally:
  - "Add task buy groceries"
  - "Mark completed"
  - "Delete task"
  - "Show only in progress tasks"

### Manual Voice Input

If you prefer traditional voice input:

1. Keep "Voice Input" enabled but "Wake Word Detection" disabled
2. Click the microphone button (🎤) to start listening
3. Speak your command
4. The app will process and execute the command

## 🤖 AI Assistant Capabilities

### Recommendations

- **Next Task Suggestion**: AI analyzes all tasks and recommends the most important one to work on next
- **Urgency Scoring**: Tasks scored by due date, current status, and description complexity
- **Duration Estimation**: AI estimates time needed based on task complexity

### Productivity Insights

- **Overdue Detection**: Alerts for tasks past their due date
- **Workload Balance**: Suggests focusing on completing in-progress tasks
- **Completion Analytics**: Shows progress rate and motivational messages
- **Work Distribution**: Alerts when too many tasks are in-progress

### Smart Suggestions

- Warning icon (⚠️) for critical issues (overdue tasks)
- Info icon (💡) for optimization tips
- Success icon (✨) for achievements and milestones
- Rocket icon (🚀) for action items

## 🔧 Technology Stack

- **React 19.2.3** - Modern UI framework
- **Web Speech API** - Native browser speech recognition and synthesis
- **localStorage** - Persistent settings and task storage
- **CSS3** - Responsive design with theme support
- **Semantic HTML5** - Accessibility foundation

## ⚙️ Configuration

### Browser Requirements

- Chrome/Edge (latest) - Full support
- Firefox (latest) - Full support
- Safari 14.1+ - Full support (native Web Speech API)

### Permissions Required

- Microphone access (for voice input)
- Storage access (for task persistence)

## 🚀 Getting Started

### Installation

```bash
cd react-project
npm install
npm start
```

### Access the Application

- Local: http://localhost:3001
- Mobile: http://192.168.31.182:3001 (replace with your IP)

## 💡 Quick Tips

### For New Users

1. **Start with themes** - Try Dark or High Contrast theme to find your preference
2. **Enable text-to-speech** - Audio feedback helps you understand what's happening
3. **Try AI assistant** - It learns your task patterns and helps prioritize
4. **Test wake word** - Say "Hello Inferno" to experience hands-free interaction

### Best Practices

- Enable text-to-speech along with voice input for complete multimodal experience
- Use keyboard shortcuts for faster navigation
- Let the AI assistant learn your workflow (add tasks consistently)
- Enable wake word detection for truly hands-free operation
- Adjust font size based on your comfort level

## 🎓 Educational Value

This system demonstrates:

- **Adaptive UI Design** - Dynamic theme switching
- **Multimodal Interaction** - Voice, text, keyboard, mouse
- **AI Integration** - Smart analysis and recommendations
- **Accessibility Standards** - WCAG 2.1 compliance
- **React Patterns** - Context API, Custom Hooks, State Management
- **Web APIs** - Speech Recognition, localStorage, ARIA
- **Responsive Design** - Mobile-first approach with desktop support

## ♿ Accessibility Compliance

- **WCAG 2.1 Level AA** - Meets Web Content Accessibility Guidelines
- **Section 508** - U.S. federal accessibility standards
- **ARIA Best Practices** - Proper roles, labels, and live regions
- **Color Contrast** - WCAG AA minimum contrast ratios
- **Keyboard Accessible** - All features accessible via keyboard
- **Screen Reader Compatible** - Tested with VoiceOver, NVDA, JAWS

## 🔐 Privacy & Data

- All data stored locally in browser (localStorage)
- No server communication
- No tracking or analytics
- Your tasks stay private
- Settings backed up in browser storage

## 📝 Voice Commands Reference

### Task Management

- "Add task [task name]" → Creates new task
- "New task [description]" → Creates new task
- "Mark complete [task name]" → Marks task as done
- "Mark completed [task name]" → Marks task as done
- "Delete task [task name]" → Deletes task
- "Remove task [task name]" → Deletes task

### Filtering

- "Show all" → Shows all task types
- "Show completed" → Shows only completed tasks
- "Show in progress" → Shows only in-progress tasks
- "Show not started" → Shows only not-started tasks

## 🐛 Troubleshooting

### Voice Input Not Working

1. Check browser microphone permissions
2. Ensure you're using a supported browser
3. Check system microphone is not muted
4. Try reloading the page
5. Restart browser if issue persists

### Wake Word Not Detecting

1. Speak clearly and naturally
2. Ensure quiet background (less ambient noise)
3. Speak directly into microphone
4. Try different pronunciation variations
5. Check browser permissions

### Theme Not Applying

1. Clear browser cache (Ctrl+Shift+Delete)
2. Hard refresh page (Ctrl+Shift+R)
3. Check localStorage is enabled
4. Try different browser

## 🌟 Future Enhancements

- [ ] Speech-to-text accuracy improvements with context awareness
- [ ] More theme options (Solarized, Monokai)
- [ ] Task analytics dashboard
- [ ] Recurring tasks support
- [ ] Task categories and tags
- [ ] Collaborative task sharing
- [ ] Cloud synchronization
- [ ] Mobile app (React Native)
- [ ] Offline support with service workers
- [ ] Custom voice profiles

## 🤝 Contributing

This project is open for contributions! Areas for improvement:

- Additional voice commands
- More AI suggestions
- New color themes
- Performance optimizations
- Documentation improvements
- Accessibility enhancements

## 📄 License

MIT License - Feel free to use, modify, and distribute.

## 🙏 Acknowledgments

Built to demonstrate that **accessibility is not a limitation, but an opportunity for innovation**. Every user deserves an interface that works for them.

---

**Remember**: Accessible design benefits everyone, not just people with disabilities. Clear layouts, simple navigation, and multimodal interaction improve usability for all users.

**Start speaking with "Hello Inferno"!** 🎤✨
