import React, { useState, useEffect } from "react";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";

function App() {
  const [todos, setTodos] = useState([]);
  const [search, setSearch] = useState("");

  // جلب المهام من API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?userId=1")
      .then(res => res.json())
      .then(data => setTodos(data.slice(0, 10))); // نعرض فقط 10 مهام
  }, []);

  // إضافة مهمة جديدة
  const addTodo = (title) => {
    const newTodo = {
      id: Date.now(),
      title,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
  };

  // تعديل حالة المهمة
  const toggleTodo = (id) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // حذف مهمة
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  // البحث
  const filteredTodos = todos.filter(todo =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App" style={{ padding: 20 }}>
      <h1>📋 Liste des tâches</h1>
      <input
        type="text"
        placeholder="🔍 Rechercher une tâche..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={filteredTodos}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
      />
    </div>
  );
}

export default App;
