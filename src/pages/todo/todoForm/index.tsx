import { useState } from "react";
import "./index.scss";
import { useAddTodo } from "./hooks";

const TodoForm = () => {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [isTitleError, setIsTitleError] = useState(false);
  const addTodo = useAddTodo();

  const onFormSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (title) {
      addTodo(title, desc);
    } else {
      setIsTitleError(true);
    }
  };

  const onTitleChange = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>
  ) => {
    setTitle(e.target.value);
    if (isTitleError) setIsTitleError(false);
  };

  return (
    <div className="todo-form">
      <div className="app-header">Add Tado</div>
      <form onSubmit={onFormSubmit}>
        <section className="todo-form__fields">
          <div>
            <input
              id="title"
              value={title}
              onChange={onTitleChange}
              placeholder="Enter the title"
              aria-labelledby="title-error"
            />
            {isTitleError && (
              <span id="title-error" className="todo-form__field-error">
                Title is required
              </span>
            )}
          </div>
          <textarea
            id="desc"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="Enter the description"
          />
        </section>
        <div className="todo-form__actions">
          <button>Cancel</button>
          <button type="submit">Add</button>
        </div>
      </form>
    </div>
  );
};

export default TodoForm;
