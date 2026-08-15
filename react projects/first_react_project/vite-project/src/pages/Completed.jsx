function Completed({ tasks }) {
  const filtered = tasks.filter((task) => task.completed);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Completed Tasks
      </h2>

      {filtered.length > 0 ? (
        <ul className="space-y-3">
          {filtered.map((task) => (
            <li
              key={task.id}
              className="bg-gray-50 p-3 rounded-lg border line-through text-gray-400"
            >
              {task.text}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-500">No completed tasks yet</p>
      )}
    </div>
  );
}

export default Completed;