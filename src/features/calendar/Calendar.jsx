import { useSelector, useDispatch } from "react-redux";
import { useEffect, useLayoutEffect, useState } from "react";
import { fetchCalendar } from "./calendarSlice";
import Day from "./Day";

const Calendar = () => {
  const days = useSelector((state) => state.calendar.days);
  const loading = useSelector((state) => state.calendar.loading);
  const error = useSelector((state) => state.calendar.error);
  const dispatch = useDispatch();

  const [displayDays, setDisplayDays] = useState([]);

  useEffect(() => {
    const today = new Date();

    dispatch(
      fetchCalendar({
        month: today.getMonth() + 1,
        year: today.getFullYear(),
      }),
    );
  }, [dispatch]);

  useLayoutEffect(() => {
    if (!days || Object.keys(days).length === 0) return;

    const entries = Object.entries(days);
    const firstDate = new Date(entries[0][0]);
    const firstDayOfWeek = firstDate.getDay();

    const prevDays = [];

    for (let i = firstDayOfWeek; i > 0; i--) {
      const prevDate = new Date(firstDate);
      prevDate.setDate(prevDate.getDate() - i);
      prevDays.push([
        prevDate.toLocaleDateString("en-CA"),
        {
          hebrew: "",
          events: [],
          outOfMonth: true,
        },
      ]);
    }

    const lastDate = new Date(entries[entries.length - 1][0]);
    const lastDayOfWeek = lastDate.getDay();
    const nextDays = [];
    for (let i = 1; i <= 6 - lastDayOfWeek; i++) {
      const nextDate = new Date(lastDate);
      nextDate.setDate(nextDate.getDate() + i);
      nextDays.push([
        nextDate.toLocaleDateString("en-CA"),
        {
          hebrew: "",
          events: [],
          outOfMonth: true,
        },
      ]);
    }

    setDisplayDays([...prevDays, ...entries, ...nextDays]);
  }, [days]);

  if (loading) return <p>טוען...</p>;
  if (error) return <p>שגיאה: {error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>לוח שנה</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(7, 1fr)",
          gap: "10px",
        }}
      >
        {["ראשון", "שני", "שלישי", "רביעי", "חמישי", "שישי", "שבת"].map(
          (name) => (
            <div
              key={name}
              style={{
                textAlign: "center",
                fontWeight: "bold",
                padding: "8px",
                backgroundColor: "#eee",
              }}
            >
              {name}
            </div>
          ),
        )}

        {displayDays.map(([dateKey, dayData]) => (
          <Day key={dateKey} date={dateKey} dayData={dayData} />
        ))}
      </div>
    </div>
  );
};

export default Calendar;
