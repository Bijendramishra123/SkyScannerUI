import React, { useState } from "react";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import { enUS } from "date-fns/locale"; //  locale import
import "react-date-range/dist/styles.css"; // main style file
import "react-date-range/dist/theme/default.css"; // theme css
import "./App.css";

function App() {
  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const handleContinue = () => {
    alert(
      `Selected Range: ${format(range[0].startDate, "dd MMM yyyy", { locale: enUS })} → ${format(
        range[0].endDate,
        "dd MMM yyyy",
        { locale: enUS }
      )}`
    );
  };

  return (
    <div className="app">
      <h1 className="title">Reservation Date</h1>

      {/* Date Range Picker */}
      <div className="calendar-wrapper">
        <DateRange
          editableDateInputs={true}
          onChange={(item) => setRange([item.selection])}
          moveRangeOnFirstSelection={false}
          ranges={range}
          locale={enUS} // locale added to DateRange
        />
      </div>

      {/* Continue Button */}
      <button className="btn-continue" onClick={handleContinue}>
        Continue
      </button>
    </div>
  );
}

export default App;
