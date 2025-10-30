import React from 'react';
import { useSelector } from 'react-redux';
import TodoItem from '../TodoItem/TodoItem';
import styles from './TodoList.module.css';

const TodoList = () => {
  const tasks = useSelector(state => state.todos.list); 

  return (
    <div className={styles.todoList}>
      <h2>Список дел</h2>
      {tasks.length === 0 ? (
        <p>Нет задач</p>
      ) : (
        tasks.map(task => <TodoItem key={task.id} task={task} />)
      )}
    </div>
  );
};

export default TodoList;
