import { useNavigate } from "react-router-dom";
import styles from "./TaskScreen.module.css";
import Checklist from "../../assets/Checklist.png";
import Group162 from "../../assets/Group162.png";

import { Link } from "react-router-dom";

const TaskScreen = ({ tasks }) => {
  const navigate = useNavigate();
  const handleAddTask = () => navigate("/AddTask");

  const hasTasks = tasks && tasks.length > 0;
  return (
    <div className={styles.taskScreen}>
      {hasTasks ? (
              <div className={styles.taskList}>
          {tasks.map((task) => (
            <div key={task.id} className={styles.taskItem}>
              <input type="checkbox" checked={task.completed} readOnly />
              <span className={task.completed ? styles.completed : ""}>
                {task.text}
              </span>
            </div>
          ))}
          
        </div>
      ) : (
              <div className={styles.emptyState}>
          <img src={Checklist} alt="Checklist" className={styles.checklistImage} />
          <div className={styles.textContent}>
            <h1>What do you want to do today?</h1>
            <p>Tap + to add your tasks</p>
          </div>
          <img         
            src={Group162}
            alt="Group162"
            onClick={handleAddTask}
            className={styles.cross}
          />
          <div className={styles.buttonContainer}>
        <Link to="/" className={styles.backButton}>
          Back
        </Link>
        <Link to="/Planner" className={styles.getStartedButton}>
          Calendar
        </Link>
      </div>
        </div>
      )}

     
      
    </div>
  );
};

export default TaskScreen;

// import { useNavigate, Link } from "react-router-dom";
// import styles from "./TaskScreen.module.css";
// import Checklist from "../../assets/Checklist.png";
// import calendar from '../../assets/calendar.png';

// const TaskScreen = ({ tasks }) => {
//   const navigate = useNavigate();
//   const handleAddTask = () => navigate("/AddTask");

//   const hasTasks = tasks && tasks.length > 0;

//   return (
//     <div className={styles.taskScreen}>
//       {hasTasks ? (
//         // Состояние с задачами
//         <div className={styles.taskList}>
//           {tasks.map((task) => (
//             <div key={task.id} className={styles.taskItem}>
//               <input type="checkbox" checked={task.completed} readOnly />
//               <span className={task.completed ? styles.completed : ""}>
//                 {task.text}
//               </span>
//             </div>
//           ))}
//           <img
//         src={Group162}
//         alt="Group162"
//         onClick={handleClick}
//         className={styles.cross}
//       />
//         </div>
//       ) : (
//         // Пустое состояние
//         <div className={styles.emptyState}>
//           <img src={Checklist} alt="Checklist" className={styles.checklistImage} />
//           <div className={styles.textContent}>
//             <h1>What do you want to do today?</h1>
//             <p>Tap + to add your tasks</p>
//           </div>
//           <button
//             onClick={handleAddTask}
//             className={styles.addButton}
//           >
//             +
//           </button>
//         </div>
//       )}

//       {/* Футер с календарём и кнопкой Back */}
//       <div className={styles.footer}>
//         <Link to="/" className={styles.backButton}>
//           Back
//         </Link>
//         <div className={styles.calendarContainer}>
//           <img src={calendar} alt="Calendar" className={styles.calendarImage} />
//           <p>Calendar</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default TaskScreen;
