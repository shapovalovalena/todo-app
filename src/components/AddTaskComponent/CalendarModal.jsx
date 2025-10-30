import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const CalendarModal = ({ onClose, onSelectDate }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleSelect = (date) => {
    setSelectedDate(date);
    onSelectDate(date);
    onClose();
  };

  return (
    <div className="modalBackdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <DatePicker
          selected={selectedDate}
          onChange={handleSelect}
          inline
        />
         </div>
    </div>
  );
};

export default CalendarModal;