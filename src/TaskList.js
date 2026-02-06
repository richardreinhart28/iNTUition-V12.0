import React, {useState} from 'react';
import { useAccessibility } from './AccessibilityContext';

const TaskList = ({task, onEdit, onDelete}) => {
    const { speak } = useAccessibility();
    
    const [isEditing, setIsEditing] = useState(false);
    
    const [newName, setNewName] = useState(task.name);
    const [newDesc, setNewDesc] = useState(task.description);
    const [newDate, setNewDate] = useState(task.dueDate);
    const [newStatus, setNewStatus] = useState(task.status);

    const handleSave = () => {
        const updatedTask = {
            ...task,
            name: newName,
            description: newDesc,
            dueDate: newDate,
            status: newStatus
        };

        onEdit(updatedTask);
        speak(`Task updated: ${newName}`);
        setIsEditing(false);
    };

    const handleCancel = () => {
        setNewName(task.name);
        setNewDesc(task.description);
        setNewDate(task.dueDate);
        setNewStatus(task.status);
        setIsEditing(false);
    };

    const handleDelete = () => {
        if (window.confirm(`Delete task "${task.name}"?`)) {
            onDelete(task.id);
        }
    };

    const handleMarkComplete = () => {
        if (task.status !== 'Completed') {
            onEdit({ ...task, status: 'Completed' });
            speak(`Task completed: ${task.name}`);
        }
    };

    if (isEditing) {
        return(
            <div className="task-item edit-mode" role="region" aria-label={`Editing ${task.name}`}>
                <div className="edit-inputs">
                    <label htmlFor={`task-name-${task.id}`}>
                        Task Name:
                        <input 
                            id={`task-name-${task.id}`}
                            type="text" 
                            value={newName} 
                            onChange={(e) => setNewName(e.target.value)}
                            aria-label="Task name" 
                        />
                    </label>

                    <label htmlFor={`task-desc-${task.id}`}>
                        Task Description:
                        <textarea 
                            id={`task-desc-${task.id}`}
                            value={newDesc} 
                            onChange={(e) => setNewDesc(e.target.value)}
                            aria-label="Task description"
                        />
                    </label>

                    <label htmlFor={`task-date-${task.id}`}>
                        Due Date:
                        <input 
                            id={`task-date-${task.id}`}
                            type="date" 
                            value={newDate} 
                            onChange={(e) => setNewDate(e.target.value)}
                            aria-label="Due date" 
                        />
                    </label>

                    <label htmlFor={`task-status-${task.id}`}>
                        Status:
                        <select 
                            id={`task-status-${task.id}`}
                            value={newStatus} 
                            onChange={(e) => setNewStatus(e.target.value)}
                            aria-label="Task status"
                        >
                            <option value="Not Started">Not Started</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </label>
                </div>
            
                <div className="edit-actions">
                    <button 
                        className="save-btn" 
                        onClick={handleSave}
                        aria-label="Save changes"
                    >
                        Save
                    </button>
                    <button 
                        className="cancel-btn" 
                        onClick={handleCancel}
                        aria-label="Cancel editing"
                    >
                        Cancel
                    </button>
                </div>
            </div>
        )
    };

    return (
        <div className="task-item" role="article" aria-label={`Task: ${task.name}, Status: ${task.status}`}>
            <div className="task-desc">
                <h4>{task.name}</h4>
                <p>{task.description}</p>
                <div className="task-info">
                    <span>Due Date: <time dateTime={task.dueDate}>{task.dueDate || 'Not set'}</time></span>
                    <span>Status: <span className={`status-badge status-${task.status.replace(/\s/g, '-')}`}>{task.status}</span></span>
                </div>
            </div>
            <div className="task-action">
                <button 
                    className="edit-btn" 
                    onClick={() => {
                        setIsEditing(true);
                        speak(`Editing task: ${task.name}`);
                    }}
                    aria-label={`Edit task ${task.name}`}
                >
                    Edit
                </button>
                {task.status !== 'Completed' && (
                    <button 
                        className="complete-btn" 
                        onClick={handleMarkComplete}
                        aria-label={`Mark task ${task.name} as completed`}
                    >
                        ✓ Complete
                    </button>
                )}
                <button 
                    className="delete-btn" 
                    onClick={handleDelete}
                    aria-label={`Delete task ${task.name}`}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TaskList;