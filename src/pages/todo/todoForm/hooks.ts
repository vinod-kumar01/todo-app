import { useNavigate } from "react-router";
import useTodo from "../TodoContext";

export const useAddTodo = () => {
  const { dispatch } = useTodo();
  const navigate = useNavigate();

  const addTodo = (title: string, desc: string) => {
    const date = new Date();
    dispatch({
      type: "ADD_TODO",
      payload: {
        id: date.getMilliseconds(),
        title,
        desc,
        status: "PENDING",
        date,
      },
    });
    navigate("/todo");
  };

  return addTodo;
};
