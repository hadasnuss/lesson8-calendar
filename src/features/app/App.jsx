import { useSelector } from "react-redux";
import Calendar from "../calendar/Calendar";

function App() {
  const days = useSelector((state) => state.calendar.days);
  const firstKey = Object.keys(days)[0];
  const currentDate = firstKey ? new Date(firstKey) : new Date();
  const monthYearDisplay = currentDate.toLocaleString("he-IL", {
    month: "long",
    year: "numeric",
  });
  return (
    <div className="App">
      <h2>{monthYearDisplay}</h2>
      <Calendar />
    </div>
  );
}

export default App;
