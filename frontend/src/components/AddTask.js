import React, { useState } from 'react';

const AddTask = ({ addTask }) => {
  const [text, setText] = useState('');

  const onSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    
    addTask(text);
    setText('');
  };

  return (
    <form className="task-form" onSubmit={onSubmit}>
      <input
        type="text"
        className="task-input"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button type="submit" className="task-button">Add Task</button>
    </form>
  );
};

export default AddTask;