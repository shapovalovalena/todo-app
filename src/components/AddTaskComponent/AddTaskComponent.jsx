import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../../redux/slices/TodoSlice";
import { useNavigate, Link } from "react-router-dom";
import styles from "./AddTaskComponent.module.css";
import calendar from "../../assets/calendar.png";
import CalendarModal from "./CalendarModal";
import send from "../../assets/send.png";
import frame161 from "../../assets/Frame161.png";

const AddTaskComponent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [task, setTask] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    dispatch(
      addTodo({
        text: task,
        date: selectedDate ? selectedDate.toISOString() : null,
      })
    );

    setTask("");
    navigate("/planner");
  };

  return (
    <div className={styles.addTaskContainer}>
      <h1 className={styles.title}>What’s next?</h1>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formBody}>
          <textarea
            type="text"
            placeholder="Type your task here…"
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className={styles.input}
          />
          <button type="submit" className={styles.submitBtn}>
          <img src={send} alt="Send" />
        </button>
        </div>
      </form>
      <img src={frame161} alt="No events" className={styles.noEventsImage} />

      <div className={styles.backButtonContainer}>
        <Link to="/HomeScreen" className={styles.backButton}>
          Back
        </Link>
         {selectedDate && <p>Selected date: {selectedDate.toDateString()}</p>}

          {isModalOpen && (
            <CalendarModal
              onClose={() => setIsModalOpen(false)}
              onSelectDate={(date) => setSelectedDate(date)}
            />
          )}
          <div
            className={styles.calendarContainer}
            onClick={() => setIsModalOpen(true)}
          >
            <img
              src={calendar}
              alt="Calendar"
              className={styles.calendarImage}
            />
          </div>
       
      </div>
    </div>
  );
};

export default AddTaskComponent;
