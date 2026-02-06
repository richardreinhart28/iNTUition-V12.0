import React, { useState, useEffect } from 'react';
import { taskAssistant } from './AITaskAssistant';
import { useAccessibility } from './AccessibilityContext';
import './AIAssistant.css';

const AIAssistant = ({ tasks }) => {
  const { speak } = useAccessibility();
  const [isOpen, setIsOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [nextTask, setNextTask] = useState(null);
  const [encouragement, setEncouragement] = useState('');

  useEffect(() => {
    if (tasks.length > 0) {
      // Update suggestions based on current tasks
      const newSuggestions = taskAssistant.generateSuggestions(tasks);
      setSuggestions(newSuggestions);

      // Get next recommended task
      const recommended = taskAssistant.suggestNextTask(tasks);
      setNextTask(recommended);

      // Get encouraging message
      setEncouragement(taskAssistant.getEncouragingMessage());
    }
  }, [tasks]);

  const handleOpenAssistant = () => {
    setIsOpen(true);
    if (suggestions.length > 0) {
      speak(`You have ${suggestions.length} suggestions available`);
    }
  };

  const handleSpeakSuggestion = (message) => {
    speak(message);
  };

  return (
    <>
      <button
        className="ai-assistant-button"
        onClick={handleOpenAssistant}
        aria-label="Open AI Task Assistant"
        title="Get AI-powered task suggestions (Alt+I)"
      >
        🤖
      </button>

      {isOpen && (
        <div className="ai-assistant-panel" role="region" aria-label="AI Task Assistant">
          <button
            className="close-assistant"
            onClick={() => setIsOpen(false)}
            aria-label="Close AI assistant"
          >
            ✕
          </button>

          <h3>🤖 AI Task Assistant</h3>

          {/* Encouragement Section */}
          <div className="assistant-section">
            <h4>Motivation</h4>
            <div className="encouragement-message">
              <p>{encouragement}</p>
              <button
                className="speak-button"
                onClick={() => handleSpeakSuggestion(encouragement)}
                aria-label="Speak encouragement"
              >
                🔊
              </button>
            </div>
          </div>

          {/* Suggested Next Task */}
          {nextTask && (
            <div className="assistant-section">
              <h4>Recommended Next Task</h4>
              <div className="suggested-task">
                <div className="task-header">
                  <strong>{nextTask.task.name}</strong>
                  <span className={`urgency-badge urgency-${nextTask.urgency}`}>
                    {nextTask.urgency.toUpperCase()}
                  </span>
                </div>
                <p className="task-desc">{nextTask.task.description}</p>
                <div className="task-meta">
                  <span>Due: {nextTask.task.dueDate || 'No date'}</span>
                  <span className="complexity">
                    Complexity: {taskAssistant.estimateComplexity(nextTask.task.description)}
                  </span>
                  <span className="duration">
                    Est. time: {taskAssistant.estimateDuration(nextTask.task)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Suggestions Section */}
          {suggestions.length > 0 && (
            <div className="assistant-section">
              <h4>💡 Smart Suggestions</h4>
              <div className="suggestions-list">
                {suggestions.map((suggestion, index) => (
                  <div key={index} className={`suggestion suggestion-${suggestion.type}`}>
                    <span className="suggestion-icon">{suggestion.icon}</span>
                    <span className="suggestion-text">{suggestion.message}</span>
                    <button
                      className="speak-small"
                      onClick={() => handleSpeakSuggestion(suggestion.message)}
                      aria-label="Speak suggestion"
                    >
                      🔊
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Task Statistics */}
          {tasks.length > 0 && (
            <div className="assistant-section stats">
              <h4>📊 Statistics</h4>
              <div className="stats-grid">
                <div className="stat">
                  <div className="stat-number">{tasks.length}</div>
                  <div className="stat-label">Total Tasks</div>
                </div>
                <div className="stat">
                  <div className="stat-number">
                    {tasks.filter(t => t.status === 'In Progress').length}
                  </div>
                  <div className="stat-label">In Progress</div>
                </div>
                <div className="stat">
                  <div className="stat-number">
                    {tasks.filter(t => t.status === 'Completed').length}
                  </div>
                  <div className="stat-label">Completed</div>
                </div>
                <div className="stat">
                  <div className="stat-number">
                    {Math.round((tasks.filter(t => t.status === 'Completed').length / tasks.length) * 100)}%
                  </div>
                  <div className="stat-label">Complete Rate</div>
                </div>
              </div>
            </div>
          )}

          {tasks.length === 0 && (
            <div className="empty-state">
              <p>Start adding tasks to get personalized AI suggestions! 🚀</p>
            </div>
          )}
        </div>
      )}
    </>
  );
};

export default AIAssistant;
