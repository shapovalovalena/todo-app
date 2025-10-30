
import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../../redux/slices/TodoSlice";
import { useNavigate, Link } from "react-router-dom";
import styles from "./AddTaskComponent.module.css";
import calendar from '../../assets/calendar.png';
import CalendarModal from "./CalendarModal";
import send from '../../assets/send.png';

const AddTaskComponent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [task, setTask] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
   dispatch(addTodo({
  text: task,
  date: selectedDate ? selectedDate.toISOString() : null
}));
    setTask("");
    navigate("/planner");
  };

  return (
    <div className={styles.addTaskContainer}>
      <h1 className={styles.title}>What’s next?</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Type your task here…"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className={styles.input}
        />



        <div className={styles.formFooter}>
        
          <div className={styles.calendarContainer}
            onClick={() => setIsModalOpen(true)}>
            <img src={calendar} alt="Calendar" className={styles.calendarImage} />
                      </div>

          <button type="submit" className={styles.submitBtn}>
           <img src={send} alt="Send" />
          </button>
        </div>
      </form>

        {selectedDate && <p>Selected date: {selectedDate.toDateString()}</p>}

          {isModalOpen && (
        <CalendarModal
          onClose={() => setIsModalOpen(false)}
          onSelectDate={(date) => setSelectedDate(date)}
        />
      )}

      <Link to="/HomeScreen" className={styles.backButton}>
        Back
      </Link>
    </div>
  );
};

export default AddTaskComponent;



