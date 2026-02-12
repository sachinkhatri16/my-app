import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [todos, setTodos] = useState([]);

  const handleAdd = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleToggle = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h1>To Do App</h1>

        <input
          type="text"
          placeholder="Enter task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button onClick={handleAdd}>Add</button>

        <ul style={{ listStyle: "none", padding: 0 }}>
          {todos.map((todo) => (
            <li key={todo.id} style={{ margin: "10px 0" }}>
              <span
                onClick={() => handleToggle(todo.id)}
                style={{
                  cursor: "pointer",
                  textDecoration: todo.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {todo.text}
              </span>

              <button
                onClick={() => handleDelete(todo.id)}
                style={{ marginLeft: "10px" }}
              >
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
