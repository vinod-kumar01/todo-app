import useTodo, { type Todo, type TodoStatus } from "../TodoContext";
import "./index.scss";
import { TodoItem } from "./todoItem";

type TodoProps = {
  status: TodoStatus;
  todos: Todo[];
};

const TodoStatusGroup = ({ status, todos }: TodoProps) => {
  return (
    <div className="todo-status-group">
      <div className="todo-status-group__header">{status}</div>
      <section>
        {todos.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </section>
    </div>
  );
};

const TodoList = () => {
  const { state: todoList } = useTodo();
  console.log(todoList);
  const pendingTodoList = todoList.filter((todo) => todo.status === "PENDING");
  const inProgressTodoList = todoList.filter(
    (todo) => todo.status === "IN_PROGRESS"
  );
  const completedTodoList = todoList.filter(
    (todo) => todo.status === "COMPLETED"
  );

  return (
    <div>
      <div className="app-header"> TO-DO APP</div>
      <section className="list-section">
        {pendingTodoList.length > 0 && (
          <TodoStatusGroup status="PENDING" todos={pendingTodoList} />
        )}
        {inProgressTodoList.length > 0 && (
          <TodoStatusGroup status="IN_PROGRESS" todos={inProgressTodoList} />
        )}
        {completedTodoList.length > 0 && (
          <TodoStatusGroup status="COMPLETED" todos={completedTodoList} />
        )}
      </section>
    </div>
  );
};

export default TodoList;
