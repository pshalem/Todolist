import React, { useState } from 'react';

const TaskItem = ({ task, deleteTask, toggleComplete, renameTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleRename = () => {
    if (newText.trim() && newText !== task.text) {
      renameTask(task._id, newText);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleRename();
    } else if (e.key === 'Escape') {
      setNewText(task.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task._id)}
      />
      {isEditing ? (
        <input
          type="text"
          className="task-edit-input"
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          onBlur={handleRename}
          onKeyDown={handleKeyDown}
          autoFocus
        />
      ) : (
        <span 
          className={`task-text ${task.completed ? 'completed' : ''}`}
          onDoubleClick={() => setIsEditing(true)}
        >
          {task.text}
        </span>
      )}
      <div className="task-buttons">
        {!isEditing && (
          <button
            className="rename-button"
            onClick={() => setIsEditing(true)}
          >
            Rename
          </button>
        )}
        <button
          className="delete-button"
          onClick={() => deleteTask(task._id)}
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;