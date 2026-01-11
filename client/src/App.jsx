import { useQuery } from "@apollo/client/react";
import { gql } from "@apollo/client";
import "./index.css";

const GET_ALL_TODOS = gql`
  query GetAllTodos {
    getTodos {
      id
      title
      completed
      user {
        name
        phone
        email
      }
    }
  }
`;

const App = () => {
  const { data, loading } = useQuery(GET_ALL_TODOS);

  if (loading) return <h1 className="loading">Loading...</h1>;

  return (
    <div className="app">
      <h1 className="app-title">Todo List</h1>
      <div className="todos-container">
        {data.getTodos.map((todo) => (
          <div
            key={todo.id}
            className={`todo-card ${todo.completed ? "completed" : ""}`}
          >
            <h2 className="todo-title">{todo.title}</h2>
            <p className="todo-status">
              Status:{" "}
              <span>{todo.completed ? "Completed ✅" : "Pending ⏳"}</span>
            </p>
            <div className="user-info">
              <p><strong>Name:</strong> {todo.user.name}</p>
              <p><strong>Email:</strong> {todo.user.email}</p>
              <p><strong>Phone:</strong> {todo.user.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
