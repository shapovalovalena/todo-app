import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setDate } from "../../redux/slices/CalendarSlice";
import Calendar from "react-calendar";
import enUS from 'date-fns/locale/en-US';
import styles from "./CalendarScreen.module.css";
import "react-calendar/dist/Calendar.css";
import TodoList from "../TodoList/TodoList";
import { Link } from "react-router-dom";
import frame161 from '../../assets/Frame161.png';

const CalendarScreen = () => {
  const [value, setValue] = useState(new Date());
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.todos.list);

  const handleChange = (date) => {
    setValue(date);
    dispatch(setDate(date));
  };

  const hasTasks = tasks && tasks.length > 0;

  return (
    <div className={styles.calendarScreen}>
      <div className={styles.calendarWrapper}>
        <Calendar
          onChange={handleChange}
          value={value}
          className={styles.calendar}
          locale={enUS}
        />
      </div>

      <div className={styles.contentBelow}>
        {hasTasks ? (
          <TodoList />
        ) : (
          <div className={styles.noEvents}>
            <p>No events</p>
            <img src={frame161} alt="No events" className={styles.noEventsImage} />
            
          </div>
        )}
      </div>
    
       <div className={styles.backButtonContainer}>
    <Link to="/AddTask" className={styles.backButton}>
      Back
    </Link>
  </div>
        
    </div>
  );
};

export default CalendarScreen;
