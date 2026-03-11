import { Navigate, Route, Routes } from "react-router";
import "./App.css";
import { TodoForm, TodoLayout, TodoList } from "./pages";

function App() {
  return (
    <Routes>
      <Route path="*" element={<Navigate to="/todo" replace />} />
      <Route path="/todo" element={<TodoLayout />}>
        <Route index element={<TodoList />} />
        <Route path="add" element={<TodoForm />} />
        <Route path="edit/:id" element={<TodoForm />} />
      </Route>
    </Routes>
  );
}

export default App;
