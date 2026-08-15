import { useState } from "react";

function Home({ tasks, setTasks }) {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    if (input.trim() === "") return;

    const newTask = {
      id: Date.now(),
      text: input,
      completed: false
    };

    setTasks([...tasks, newTask]);
    setInput("");
  };

  const handleClick = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleSave = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, text: editText } : task
    );

    setTasks(updatedTasks);
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Your Tasks
      </h2>

      {/* Input */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a new task..."
          className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Add
        </button>
      </div>

      {/* Tasks */}
      <ul className="space-y-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border"
          >
            {editId === task.id ? (
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="flex-1 border rounded px-2 py-1 mr-2"
                />
                <button
                  onClick={() => handleSave(task.id)}
                  className="text-green-600"
                >
                  💾
                </button>
              </>
            ) : (
              <>
                <span
                  onClick={() => handleClick(task.id)}
                  className={`flex-1 cursor-pointer ${
                    task.completed ? "line-through text-gray-400" : ""
                  }`}
                >
                  {task.text}
                </span>

                <div className="flex gap-3 ml-4">
                  <button
                    onClick={() => {
                      setEditId(task.id);
                      setEditText(task.text);
                    }}
                    className="text-blue-500 hover:scale-110 transition"
                  >
                    ✏️
                  </button>

                  <button
                    onClick={() => handleDelete(task.id)}
                    className="text-red-500 hover:scale-110 transition"
                  >
                    ❌
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Home;