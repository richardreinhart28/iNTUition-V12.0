// AI Task Assistant - Local implementation without external API
// This provides intelligent suggestions and analysis using built-in algorithms

export class AITaskAssistant {
  constructor() {
    this.taskHistory = [];
  }

  // Analyze task urgency based on due date
  analyzeUrgency(task) {
    if (!task.dueDate) return 'low';
    
    const today = new Date();
    const dueDate = new Date(task.dueDate);
    const daysUntilDue = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntilDue < 0) return 'overdue';
    if (daysUntilDue === 0) return 'critical';
    if (daysUntilDue <= 3) return 'high';
    if (daysUntilDue <= 7) return 'medium';
    return 'low';
  }

  // Suggest next task to work on
  suggestNextTask(tasks) {
    if (!tasks || tasks.length === 0) return null;

    // Filter incomplete tasks
    const incompleteTasks = tasks.filter(t => t.status !== 'Completed');
    if (incompleteTasks.length === 0) return null;

    // Score tasks based on urgency, status, and other factors
    const scoredTasks = incompleteTasks.map(task => {
      let score = 0;
      
      // Urgency score
      const urgency = this.analyzeUrgency(task);
      const urgencyScores = {
        'overdue': 100,
        'critical': 80,
        'high': 60,
        'medium': 30,
        'low': 10
      };
      score += urgencyScores[urgency] || 0;

      // Status score
      if (task.status === 'In Progress') score += 50; // Continue what's started
      if (task.status === 'Not Started') score += 20;

      // Description length score (longer descriptions = more detailed work)
      if (task.description && task.description.length > 100) score += 15;

      return { task, score, urgency };
    });

    // Return highest-scoring task
    return scoredTasks.reduce((best, current) => 
      current.score > best.score ? current : best
    );
  }

  // Generate productivity suggestions
  generateSuggestions(tasks) {
    const suggestions = [];

    // Check for overdue tasks
    const overdueTasks = tasks.filter(t => 
      t.status !== 'Completed' && this.analyzeUrgency(t) === 'overdue'
    );
    if (overdueTasks.length > 0) {
      suggestions.push({
        type: 'warning',
        message: `You have ${overdueTasks.length} overdue task(s). Consider completing them first.`,
        icon: '⚠️'
      });
    }

    // Check for too many in-progress tasks
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress');
    if (inProgressTasks.length > 3) {
      suggestions.push({
        type: 'info',
        message: `You have ${inProgressTasks.length} tasks in progress. Consider focusing on completing them.`,
        icon: '💡'
      });
    }

    // Completion rate suggestion
    const completedTasks = tasks.filter(t => t.status === 'Completed');
    const completionRate = tasks.length > 0 ? (completedTasks.length / tasks.length) * 100 : 0;
    
    if (completionRate >= 75) {
      suggestions.push({
        type: 'success',
        message: `Great progress! You've completed ${Math.round(completionRate)}% of your tasks.`,
        icon: '✨'
      });
    }

    // Suggest workload balance
    const tasksByStatus = {
      'Not Started': tasks.filter(t => t.status === 'Not Started').length,
      'In Progress': inProgressTasks.length,
      'Completed': completedTasks.length
    };

    if (tasksByStatus['Not Started'] > tasksByStatus['In Progress'] * 2) {
      suggestions.push({
        type: 'tip',
        message: 'Many unstarted tasks. Try starting with the most urgent one.',
        icon: '🚀'
      });
    }

    return suggestions;
  }

  // Smart task categorization
  categorizeTask(taskName, description) {
    const text = `${taskName} ${description}`.toLowerCase();
    
    const categories = {
      'work': ['meeting', 'project', 'deadline', 'report', 'presentation', 'client', 'email', 'conference'],
      'personal': ['home', 'family', 'exercise', 'health', 'shopping', 'cleaning', 'appointment'],
      'learning': ['course', 'study', 'learn', 'read', 'tutorial', 'workshop', 'training'],
      'urgent': ['asap', 'emergency', 'critical', 'important', 'priority', 'immediate']
    };

    const scores = {};
    for (const [category, keywords] of Object.entries(categories)) {
      scores[category] = keywords.filter(keyword => text.includes(keyword)).length;
    }

    const topCategory = Object.entries(scores).reduce((best, current) => 
      current[1] > best[1] ? current : best
    )[0];

    return topCategory || 'general';
  }

  // Natural language task estimation
  estimateComplexity(description) {
    if (!description) return 'simple';
    
    const length = description.length;
    const keywordCount = (description.match(/and|but|also|however|meanwhile/gi) || []).length;

    // Score based on description complexity
    if (length < 50 && keywordCount === 0) return 'simple';
    if (length < 150 && keywordCount < 2) return 'moderate';
    return 'complex';
  }

  // Predict task duration based on complexity and description
  estimateDuration(task) {
    const complexity = this.estimateComplexity(task.description);
    
    const durationMap = {
      'simple': '15-30 minutes',
      'moderate': '1-2 hours',
      'complex': '3+ hours'
    };

    return durationMap[complexity];
  }

  // Generate encouraging messages
  getEncouragingMessage() {
    const messages = [
      'You\'re doing great! Keep up the momentum.',
      'One step at a time. You\'ve got this!',
      'Breaking tasks into smaller steps makes progress easier.',
      'Remember, completed is better than perfect.',
      'Every task completed is a win. Celebrate your progress!',
      'Focus on what you can control today.',
      'You\'re closer to your goals than yesterday.',
      'Small progress is still progress. Keep going!'
    ];

    return messages[Math.floor(Math.random() * messages.length)];
  }
}

// Export singleton instance
export const taskAssistant = new AITaskAssistant();
