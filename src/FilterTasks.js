import { useAccessibility } from './AccessibilityContext';

const FilterTasks = ({currentFilter, onFilterChange}) => {
    const { speak } = useAccessibility();
    const options = ['Not Started', 'In Progress', 'Completed'];

    const handleFilterChange = (option) => {
        onFilterChange(option);
        const newState = !currentFilter.includes(option);
        speak(`${option} ${newState ? 'shown' : 'hidden'}`);
    };

    return (
        <div className="filter-sect" role="region" aria-label="Filter tasks by status">
            <h3>Filter Tasks</h3>

            <div className="filter-options">
                {options.map(option =>(
                    <label key={option} className="filter-label">
                        <input
                            type="checkbox"
                            checked={currentFilter.includes(option)}
                            onChange={() => handleFilterChange(option)}
                            aria-label={`Show ${option} tasks`}
                        />
                        <span>{option}</span>
                    </label>
                ))}
            </div>
        </div>
    )
}

export default FilterTasks;