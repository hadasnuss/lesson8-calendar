import { useDispatch } from "react-redux";
import { addEvent } from "./calendarSlice";

const Day = ({ date, dayData }) => {
  const dispatch = useDispatch();
  const gregorianDay = new Date(date).getDate();

  const isOutOfMonth = dayData?.outOfMonth === true;

  const handleShowEvents = () => {
    if (dayData?.events && dayData.events.length > 0) {
      alert(dayData.events.join("\n"));
    } else {
      alert("אין אירועים רשומים ליום זה");
    }
  };

  const handleAddEvent = () => {
    const eventName = prompt("הזן שם אירוע חדש:");
    if (eventName) {
      dispatch(addEvent({ date, eventName }));
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ccc",
        padding: "10px",
        minHeight: "80px",
        backgroundColor: isOutOfMonth ? "#f0f0f0" : "#fefefe",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        color: isOutOfMonth ? "#bbb" : "black",
      }}
    >
      <div>
        <div style={{ fontWeight: "bold" }}>{gregorianDay}</div>
        <div style={{ fontSize: "0.9em" }}>{dayData.hebrew}</div>
         
        {!isOutOfMonth && (
        <>
        <div
          onClick={handleShowEvents}
          style={{
            cursor: "pointer",
            color: "blue",
            fontSize: "0.8em",
            marginTop: "5px",
          }}
        >
          אירועים: {dayData?.events?.length || 0}
        </div>
         <button
          onClick={handleAddEvent}
          style={{ marginTop: "10px", fontSize: "0.7em", cursor: "pointer" }}
         >
        הוסף אירוע
         </button>
        </>
        )}
      </div>
    </div>
  );
};

export default Day;
