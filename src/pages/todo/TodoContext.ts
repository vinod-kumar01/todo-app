import { createContext, useContext } from "react";

export type TodoStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

export interface Todo {
  id: number;
  title: string;
  desc: string;
  status: TodoStatus;
  date: Date;
}

export type Action =
  | {
      type: "ADD_TODO";
      payload: Todo;
    }
  | {
      type: "EDIT_TODO";
      payload: Todo;
    }
  | {
      type: "DELETE_TODO";
      payload: number;
    };

export const TodoContext = createContext<
  | { state: Todo[]; dispatch: React.ActionDispatch<[action: Action]> }
  | undefined
>(undefined);

const useTodo = () => {
  const context = useContext(TodoContext);
  if (!context) throw new Error("useTodo must be used within a TodoProvider");
  return context;
};

export default useTodo;

const todoList = localStorage.getItem("todoList");
export const todoFromStore: Todo[] = (() => {
  try {
    return todoList ? (JSON.parse(todoList) as Todo[]) : [];
  } catch (error) {
    console.error("Failed to parse todoList from localStorage", error);
    return [];
  }
})();
