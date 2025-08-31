import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Navbar from './component/Navbar';

function TodoApp() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editTaskId, setEditTaskId] = useState(null); // Track which task is being edited
  const [editText, setEditText] = useState(''); // Text for the edit input

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id:uuidv4(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
    if (editTaskId === id) setEditTaskId(null); // Exit edit mode if deleting edited task
  };

  const handleEdit = (id, text) => {
    console.log(id)
    console.log(text)
    setEditTaskId(id);
    setEditText(text); // Set the current task text for editing
  };

  const saveEdit = (id) => {
    console.log("saveEdidt",id)
    if (!editText.trim()) return; // Prevent saving empty edits
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editText } : task
      )
    );
    setEditTaskId(null); // Exit edit mode
  };

  const cancelEdit = () => {
    setEditTaskId(null); // Exit edit mode without saving
  };

  return (
    <>
      <Navbar />
      <div className="bg-violet-200 mx-[100px] mt-5 p-4 rounded-lg h-[80vh] flex flex-col">
        <h1 className="text-2xl font-bold text-center text-violet-900 mb-4">
          Todo App
        </h1>

        <form onSubmit={handleAdd} className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Add a new task..."
            className="flex-1 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
          />
          <button
            type="submit"
            className="bg-violet-500 text-white px-4 py-2 rounded-lg hover:bg-violet-900 transition-colors"
          >
            Add
          </button>
        </form>

        <ul className="flex-1 overflow-y-auto space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center justify-between p-3 border border-gray-200 rounded-lg ${
                task.completed ? 'bg-gray-100 line-through text-gray-500' : ''
              }`}
            >
              {editTaskId === task.id ? (
                <div className="flex-1 min-w-0 flex items-center gap-2">
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    className="flex-1 p-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-violet-500"
                  />
                  <button
                    onClick={() => saveEdit(task.id)}
                    className="bg-green-500 text-white px-2 py-1 rounded-lg hover:bg-green-600 transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="bg-gray-500 text-white px-2 py-1 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex-1 min-w-0">
                  <div
                    className="flex items-center cursor-pointer"
                    onDoubleClick={() => handleEdit(task.id, task.text)}
                  >
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleComplete(task.id)}
                      className="mr-2"
                    />
                    <span className="break-words overflow-hidden">
                      {task.text}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex-shrink-0 ml-2 space-x-2">
                {editTaskId !== task.id && (
                  <>
                    <button
                      onClick={() => handleEdit(task.id, task.text)}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
          {tasks.length === 0 && (
            <p className="text-center text-gray-500 mt-4">No tasks yet. Add one!</p>
          )}
        </ul>
      </div>
    </>
  );
}

export default TodoApp;