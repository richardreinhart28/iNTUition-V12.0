import React, {useState} from 'react';
import { useAccessibility } from './AccessibilityContext';

const AddNewTask = ({onAddTask}) => {
    const { speak } = useAccessibility();

    const [name, setName] = useState('');
    const [desc, setDesc] = useState('');
    const [date, setDate] = useState('');
    const [status, setStatus] = useState('Not Started');

    const handleAddTask = () => {
        if (!name) {
            const message = "Please enter a task name.";
            speak(message);
            return alert(message);
        }

        const newTask = {
            id: Date.now(),
            name,
            description: desc,
            dueDate: date,
            status: status
        };

        onAddTask(newTask);

        setName('');
        setDesc('');
        setDate('');
        setStatus('Not Started');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && e.ctrlKey) {
            handleAddTask();
        }
    };

    return (
        <div className="box" role="region" aria-label="Add new task form">
            <h3>Add New Task</h3>

            <div className="task-name">
                <label htmlFor="task-input-name">Task Name:</label>
                <input 
                    id="task-input-name"
                    type="text" 
                    placeholder="Enter task name"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyPress={handleKeyPress}
                    aria-label="Task name input"
                />
            </div>

            <div className="task-desc">
                <label htmlFor="task-input-desc">Task Description:</label>
                <textarea 
                    id="task-input-desc"
                    placeholder="Enter task description (optional)"
                    className="form-input"
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    onKeyPress={handleKeyPress}
                    aria-label="Task description input"
                ></textarea>
            </div>

            <div className="input-row">
                <label className="label-text" htmlFor="task-input-date">Due Date:</label>
                <input 
                    id="task-input-date"
                    type="date"
                    className="date-input"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    aria-label="Due date input"
                />
            </div>
            <div className="status-row">
                {['Not Started', 'In Progress', 'Completed'].map((opt) => (
                    <label key={opt} className="radio-label">
                        <input
                            type="radio"
                            name="status"
                            value={opt}
                            checked={status === opt}
                            onChange={(e) => setStatus(e.target.value)}
                            aria-label={`Status: ${opt}`}
                        />
                        {opt}
                    </label>
                ))}
            </div>

            <button 
                className="add-btn" 
                onClick={handleAddTask}
                aria-label="Add new task (Ctrl+Enter)"
            >
                Add Task
            </button>
        </div>
    );
};

export default AddNewTask;