import './App.css';
import Header from "./MyComponents/Header";
import { Todos } from './MyComponents/Todos';
import { Footer } from './MyComponents/Footer';
import { AddTodo } from './MyComponents/AddTodo';
import { ClockScene } from './MyComponents/ClockScene';
import React, { useState, useEffect } from 'react';

function App() {
  let initTodo;
  if (localStorage.getItem("todos") === null) {
    initTodo = [];
  }
  else {
    initTodo = JSON.parse(localStorage.getItem("todos"));
  }

  const [todos, setTodos] = useState(initTodo);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos])

  const onDelete = (todo) => {
    setTodos(todos.filter((e) => {
      return e.sno !== todo.sno;
    }));
  }

  const toggleTodo = (todo) => {
    const newTodos = todos.map((item) => {
      if (item.sno === todo.sno) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setTodos(newTodos);
  }

  const addTodo = (title, desc) => {
    let sno = todos.length === 0 ? 1 : todos[todos.length - 1].sno + 1;
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
      completed: false,
      createdAt: new Date().toISOString()
    }
    setTodos([...todos, myTodo]);
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === "completed") return todo.completed;
    if (filter === "active") return !todo.completed;
    return true;
  });

  return (
    <div className="App">
      <div className="scene-container">
        <ClockScene />
      </div>
      <div className="main-container">
        <Header title="Quest" setFilter={setFilter} currentFilter={filter} />
        <main className="main-content">
          <AddTodo addTodo={addTodo} />
          <Todos
            todos={filteredTodos}
            onDelete={onDelete}
            onToggle={toggleTodo}
            filter={filter}
          />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;


