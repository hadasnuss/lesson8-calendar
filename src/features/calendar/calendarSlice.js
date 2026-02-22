import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  days: {},
  loading: false,
  error: null,
};

export const fetchCalendar = createAsyncThunk(
  "calendar/fetchCalendar",
  async ({ month, year }) => {
    const firstDay = new Date(year, month - 1, 1);
    const lastDay = new Date(year, month, 0);

    const formattedStartDate = firstDay.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    const formattedEndDate = lastDay.toLocaleDateString("en-CA", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    const response = await fetch(
      `https://www.hebcal.com/converter?cfg=json&start=${formattedStartDate}&end=${formattedEndDate}&g2h=1`,
    );

    if (!response.ok) {
      throw new Error("שגיאה בקבלת נתונים מהשרת");
    }

    const data = await response.json();

    return data;
  },
);

const calendarSlice = createSlice({
  name: "calendar",
  initialState,
  reducers: {
    addEvent: (state, action) => {
      const { date, eventName } = action.payload;
      if (state.days[date]) {
        state.days[date].events.push(eventName);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCalendar.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCalendar.fulfilled, (state, action) => {
        state.loading = false;

        const data = action.payload;
        const newDays = {};

        Object.entries(data.hdates).forEach(([date, value]) => {
          newDays[date] = {
            hebrew: value.hebrew,
            events: [],
          };
        });

        state.days = newDays;
      })
      .addCase(fetchCalendar.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addEvent } = calendarSlice.actions;
export default calendarSlice.reducer;
