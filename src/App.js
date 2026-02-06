import './App.css';
import AddNewTask from './AddNewTask';
import FilterTasks from './FilterTasks';
import TaskList from './TaskList';
import AccessibilityPanel from './AccessibilityPanel';
import AIAssistant from './AIAssistant';
import { AccessibilityProvider, useAccessibility } from './AccessibilityContext';
import React, {useState, useEffect, useCallback} from 'react';

function AppContent() {
  const { settings, speak } = useAccessibility();

  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem("my-todo-list")
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // History management for undo/redo
  const [history, setHistory] = useState([[]]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const [filterStatus, setFilterStatus] = useState(['Not Started', 'In Progress', 'Completed']);

  useEffect(() => {
    // Apply theme to document
    document.body.className = `theme-${settings.theme} font-size-${settings.fontSize}`;
  }, [settings.theme, settings.fontSize]);

  const addTask = (newTask) => {
    const newTasks = [...tasks, newTask];
    updateTasksWithHistory(newTasks);
    speak(`Task added: ${newTask.name}`);
  };

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setTasks(history[newIndex]);
      setHistoryIndex(newIndex);
      localStorage.setItem("my-todo-list", JSON.stringify(history[newIndex]));
      speak('Undo completed');
    } else {
      speak('Nothing to undo');
    }
  }, [history, historyIndex, speak]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setTasks(history[newIndex]);
      setHistoryIndex(newIndex);
      localStorage.setItem("my-todo-list", JSON.stringify(history[newIndex]));
      speak('Redo completed');
    } else {
      speak('Nothing to redo');
    }
  }, [history, historyIndex, speak]);

  useEffect(() => {
    // Set up keyboard shortcuts
    const handleKeydown = (e) => {
      // Ctrl+Z for undo
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        handleUndo();
      }
      // Ctrl+Y or Ctrl+Shift+Z for redo
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        handleRedo();
      }
      // Alt+A for accessibility panel
      if (e.altKey && e.key === 'a') {
        e.preventDefault();
        // Trigger accessibility panel (handled by component)
      }
      // Escape to cancel editing
      if (e.key === 'Escape') {
        // Close any open modals
      }
    };

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, [handleUndo, handleRedo]);

  const handleFilterChange = (status) => {
    if (filterStatus.includes(status)) {
      setFilterStatus(filterStatus.filter(s => s !== status))
    } else {
      setFilterStatus([...filterStatus, status]);
    }
  };

  const filteredTasks = tasks.filter(task => filterStatus.includes(task.status));

  // Add to history whenever tasks change
  const updateTasksWithHistory = (newTasks) => {
    setTasks(newTasks);
    localStorage.setItem("my-todo-list", JSON.stringify(newTasks));
    
    // Add new state to history, remove any future history if we're not at the end
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(newTasks);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const canUndo = historyIndex > 0;
  const canRedo = historyIndex < history.length - 1;

  const handleVoiceCommand = (command) => {
    if (command.action === 'add') {
      const newTask = {
        id: Date.now(),
        name: command.data || 'New Task',
        description: '',
        dueDate: '',
        status: 'Not Started'
      };
      addTask(newTask);
    } else if (command.action === 'filter') {
      setFilterStatus(command.data);
      speak(`Filters updated`);
    } else if (command.action === 'markComplete') {
      // Mark last incomplete task as complete
      const incompleteTask = tasks.filter(t => t.status !== 'Completed').pop();
      if (incompleteTask) {
        editTask({ ...incompleteTask, status: 'Completed' });
        speak(`Task completed: ${incompleteTask.name}`);
      } else {
        speak('No incomplete tasks to mark complete');
      }
    } else if (command.action === 'delete') {
      // Delete last task
      if (tasks.length > 0) {
        deleteTask(tasks[tasks.length - 1].id);
      }
    } else if (command.action === 'undo') {
      handleUndo();
    } else if (command.action === 'redo') {
      handleRedo();
    }
  };

  const editTask = (updatedTask) => {
    const newTasks = tasks.map((task) => 
      task.id === updatedTask.id ? updatedTask : task
    );
    updateTasksWithHistory(newTasks);
    speak(`Task updated: ${updatedTask.name}`);
  }

  const deleteTask = (id) => {
    const newTasks = tasks.filter((task) => task.id !== id);
    updateTasksWithHistory(newTasks);
    speak('Task deleted');
  };

  return (
    <main className={`App theme-${settings.theme} font-size-${settings.fontSize}`}>
      <h2>Accessible Task Manager</h2>
      <p className="subtitle">AI-powered task management with multimodal accessibility</p>
      
      {/* Undo/Redo Buttons */}
      <div className="history-controls" role="region" aria-label="Undo and redo controls">
        <button
          className={`history-btn undo-btn ${!canUndo ? 'disabled' : ''}`}
          onClick={handleUndo}
          disabled={!canUndo}
          aria-label="Undo last action (Ctrl+Z)"
          title="Undo last action (Ctrl+Z)"
        >
          ↶ Undo
        </button>
        <button
          className={`history-btn redo-btn ${!canRedo ? 'disabled' : ''}`}
          onClick={handleRedo}
          disabled={!canRedo}
          aria-label="Redo last action (Ctrl+Y)"
          title="Redo last action (Ctrl+Y)"
        >
          ↷ Redo
        </button>
      </div>
      
      <AccessibilityPanel onVoiceCommand={handleVoiceCommand} />
      <AIAssistant tasks={tasks} />
      
      <AddNewTask onAddTask={addTask} />
      <FilterTasks currentFilter={filterStatus} onFilterChange={handleFilterChange}/>
      <div className="task-list-box" role="region" aria-label="Task list">
        {filteredTasks.length === 0 && (
          <div className="empty-tasks" role="status" aria-live="polite">
            No tasks to display. Add a new task to get started!
          </div>
        )}
        {filteredTasks.map((task) => (
          <TaskList
            key={task.id}
            task={task}
            onEdit={editTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </main>
  );
}

function App() {
  return (
    <AccessibilityProvider>
      <AppContent />
    </AccessibilityProvider>
  );
}

export default App;
