import React from 'react';
import { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteTodo, editTodo } from "../../redux/slices/TodoSlice";
import styles from "./TodoItem.module.css";

const TodoItem = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(task.text);

  const handleDelete = () => {
    dispatch(deleteTodo(task.id));
  };

  const handleEdit = () => {
    if (isEditing) {
      dispatch(editTodo({ id: task.id, text: newText }));
    }
    setIsEditing(!isEditing);
  };

  return (
    <div className={styles.todoItem}>
      <div className={styles.todoInfo}>
        {isEditing ? (
          <input
            type="text"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
        ) : (
          <h3>{task.text}</h3>
        )}
        <p>{task.date ? new Date(task.date).toLocaleDateString() : "No date"}</p>
      </div>
      <div className={styles.todoActions}>
        <button onClick={handleEdit}>{isEditing ? "Save" : "Edit"}</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
};

export default TodoItem;

