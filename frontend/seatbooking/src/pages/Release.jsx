import React, { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import "../App.css";

export default function Release() {
  const [date, setDate] = useState("");
  const [mySeats, setMySeats] = useState([]);

  useEffect(() => {
    if (date) {
      API.get("/booking/my", { params: { date } })
        .then(res => setMySeats(res.data))
        .catch(() => setMySeats([]));
    } else {
      setMySeats([]);
    }
  }, [date]);

  const handleReleaseSeat = async (seat) => {
    if (!seat) return;
    try {
      const res = await API.post("/booking/release", { seat, date, makeAvailableForFloater: true });
      alert(res.data.msg);
      setMySeats(mySeats.filter(s => s.seat !== seat));
    } catch (err) {
      alert(err.response?.data?.msg || "Error releasing seat");
    }
  };

  return (
    <>
      <Navbar />
      <div className="release-bg">
        <div className="release-card">
          <h2 className="release-title">Release Your Seat</h2>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="release-date-input"
          />
          <div className="release-seats-list">
            {mySeats.length === 0 && date && <p className="release-empty">No seats booked for this date.</p>}
            {mySeats.map(s => (
              <button
                key={s.seat}
                onClick={() => handleReleaseSeat(s.seat)}
                className="release-seat-btn"
              >
                Release Seat {s.seat}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}