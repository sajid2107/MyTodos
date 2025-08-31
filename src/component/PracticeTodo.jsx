import React, { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';

export default function PracticeTodo() {
  const oldtasks = "tasks";
  const [tasks, setTasks] = useState(() => {
    const rowtasks = localStorage.getItem(oldtasks);
    if (!rowtasks) return [];
    return JSON.parse(rowtasks);
  });

  const [newTask, setNewTask] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [priority, setPriority] = useState("Low");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: uuidv4(), text: newTask, completed: false, priority }]);
    setNewTask("");
    setPriority("Low");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((item) => item.id !== id));
  };

  const handleEdit = (id, currentText) => {
    setEditId(id);
    setEditText(currentText);
  };

  const handleSave = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, text: editText } : item
      )
    );
    setEditId(null);
    setEditText("");
  };

  const toggleCompleted = (id) => {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const filterTaskNew = tasks.filter((item) => {
    if (filter === "completed") return item.completed;
    if (filter === "pending") return !item.completed;
    return true;
  });

  // save
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // count priorities
  const counts = tasks.reduce(
    (acc, item) => {
      acc[item.priority] = (acc[item.priority] || 0) + 1;
      return acc;
    },
    { High: 0, Medium: 0, Low: 0 }
  );

  const priorityFilterTasks = filterTaskNew.filter((item) => {
    if (filter === "High") return item.priority === "High";
    if (filter === "Medium") return item.priority === "Medium";
    if (filter === "Low") return item.priority === "Low";
    return true;
  });

  const clearCompletedDelete = () => {
    setTasks(tasks.filter((item) => !item.completed));
  };

  const markAllToggle = () => {
    const allCompleted = tasks.every((task) => task.completed);
    setTasks(tasks.map((task) => ({ ...task, completed: !allCompleted })));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 p-4">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <h1 className="text-2xl font-bold text-center text-purple-700 mb-6">✨ Todo App</h1>

        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          className="w-full mb-4 bg-gray-100 text-lg p-3 rounded-xl border focus:ring-2 focus:ring-purple-500"
          placeholder="🔍 Search tasks..."
        />

        {/* Add Todo */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="flex-1 bg-gray-100 p-3 rounded-xl border focus:ring-2 focus:ring-purple-500"
            placeholder="✍️ Add new task..."
          />
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="bg-gray-100 p-3 rounded-xl border cursor-pointer"
          >
            <option value="Low">🟢 Low</option>
            <option value="Medium">🟠 Medium</option>
            <option value="High">🔴 High</option>
          </select>
          <button
            onClick={handleAdd}
            className="bg-purple-600 text-white px-4 rounded-xl hover:bg-purple-700 transition cursor-pointer"
          >
            ➕
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-6">
          <button onClick={()=>setFilter("all")} className={styles}>All</button>
          <button onClick={()=>setFilter("completed")} className={styles}>Completed</button>
          <button onClick={()=>setFilter("pending")} className={styles}>Pending</button>
          <button onClick={clearCompletedDelete} className="filter-btn bg-red-500 text-white px-3 py-1 rounded-xl ">Clear Completed</button>
          <button onClick={markAllToggle} className="filter-btn bg-blue-500 text-white px-3 py-1 rounded-xl ">
            {tasks.every((task) => task.completed) ? "Mark All Uncompleted" : "Mark All Completed"}
          </button>
        </div>

        {/* Priority Count Buttons */}
        <div className="flex gap-3 mb-6">
          <button onClick={() => setFilter("High")} className="priority-btn bg-red-100">High: {counts.High}</button>
          <button onClick={() => setFilter("Medium")} className="priority-btn bg-orange-100">Medium: {counts.Medium}</button>
          <button onClick={() => setFilter("Low")} className="priority-btn bg-green-100">Low: {counts.Low}</button>
        </div>

        {/* Render Todos */}
        <ul className="space-y-3">
          {priorityFilterTasks
            .filter((item) => item.text.toLowerCase().includes(search.toLowerCase()))
            .map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm"
              >
                {editId === item.id ? (
                  <div className="flex gap-2 w-full">
                    <input
                      type="text"
                      value={editText || ""}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1 p-2 rounded-lg border"
                    />
                    <button
                      onClick={() => handleSave(item.id)}
                      className="bg-green-500 text-white px-3 rounded-lg"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={item.completed}
                        onChange={() => toggleCompleted(item.id)}
                        className="cursor-pointer"
                      />
                      <span
                        className={`${
                          item.completed ? "line-through text-gray-400" : "text-gray-800"
                        } font-medium`}
                      >
                        {item.text}
                      </span>
                      <span
                        className={`ml-2 text-sm font-semibold ${
                          item.priority === "High"
                            ? "text-red-600"
                            : item.priority === "Medium"
                            ? "text-orange-500"
                            : "text-green-600"
                        }`}
                      >
                        {item.priority}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(item.id, item.text)}
                        className="bg-yellow-400 text-white px-3 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item.id)}
                        className="bg-red-400 text-white px-3 rounded-lg"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
        </ul>
      </div>
    </div>
  );
}

/* Tailwind re-usable button classes */
const styles = `
.filter-btn {
  @apply bg-gray-200 px-3 py-1 rounded-xl hover:bg-gray-300 transition;
}
.priority-btn {
  @apply px-3 py-1 rounded-xl font-semibold;
}
`
