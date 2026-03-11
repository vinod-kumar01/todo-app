import type { Todo } from "../../TodoContext";
import "./index.scss";

export const TodoItem = ({ todo }: { todo: Todo }) => {
  const { title, status,desc, date } = todo;
  return (
    <div className="todo-item">
      <div className="todo-item__icon">{title[0]}</div>
      <div>
        <div className="space-between">
          <div className="todo-item__title">{title}</div>
          <div className="todo-item__status">{status}</div>
        </div>
        <div>{desc}</div>
        <div>{"date"}</div>
      </div>
    </div>
  );
};
