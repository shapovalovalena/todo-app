
const TodoItem = ({ task }) => {
  return (
    <div className="todo-item">
      <h3>{task.text}</h3>
      <p>{task.date ? new Date(task.date).toDateString() : "Без даты"}</p>
    </div>
  );
};

export default TodoItem;

