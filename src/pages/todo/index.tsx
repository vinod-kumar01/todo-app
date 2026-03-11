import { Outlet } from "react-router";
import {
  TodoContext,
  todoFromStore,
  type Action,
  type Todo,
} from "./TodoContext";
import { useReducer } from "react";
import "./index.scss";

const updateLocalStorage = (updatedState: Todo[]) => {
  localStorage.setItem("todoList", JSON.stringify(updatedState));
};

const reducerFn = (state: Todo[], action: Action) => {
  switch (action.type) {
    case "ADD_TODO": {
      const updatedState = [...state, action.payload];
      updateLocalStorage(updatedState);
      return updatedState;
    }

    case "EDIT_TODO": {
      const updatedState = state.map((todo) =>
        todo.id === action.payload.id ? action.payload : todo
      );
      updateLocalStorage(updatedState);
      return updatedState;
    }

    case "DELETE_TODO": {
      const updatedState = state.filter((todo) => todo.id !== action.payload);
      updateLocalStorage(updatedState);
      return updatedState;
    }
  }
};

const TodoProvider = ({ children }: { children: React.ReactElement }) => {
  const [state, dispatch] = useReducer(reducerFn, todoFromStore);
  return <TodoContext value={{ state, dispatch }}>{children}</TodoContext>;
};

const TodoLayout = () => {
  return (
    <TodoProvider>
      <Outlet />
    </TodoProvider>
  );
};

export default TodoLayout;
