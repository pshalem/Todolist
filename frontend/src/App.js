import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TaskList from './components/TaskList';
import AddTask from './components/AddTask';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/tasks');
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    }
  };

  const addTask = async (text) => {
    try {
      const response = await axios.post('http://localhost:5000/tasks', { text });
      setTasks([...tasks, response.data]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const toggleComplete = async (id) => {
    try {
      const task = tasks.find(task => task._id === id);
      const response = await axios.put(`http://localhost:5000/tasks/${id}`, { 
        completed: !task.completed 
      });
      
      setTasks(tasks.map(task => 
        task._id === id ? { ...task, completed: response.data.completed } : task
      ));
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const renameTask = async (id, newText) => {
    try {
      const response = await axios.put(`http://localhost:5000/tasks/${id}`, { 
        text: newText 
      });
      
      setTasks(tasks.map(task => 
        task._id === id ? { ...task, text: response.data.text } : task
      ));
    } catch (error) {
      console.error('Error renaming task:', error);
    }
  };

  return (
    <div className="App">
      <h1>To-Do List</h1>
      <AddTask addTask={addTask} />
      <TaskList 
        tasks={tasks} 
        deleteTask={deleteTask} 
        toggleComplete={toggleComplete}
        renameTask={renameTask}
      />
    </div>
  );
}

export default App;