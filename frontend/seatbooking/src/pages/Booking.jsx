import React, { useState, useEffect } from "react";
import API from "../services/api";

export default function Booking() {
  const [date, setDate] = useState("");
  const [availableSeats, setAvailableSeats] = useState([]);
  const [seat, setSeat] = useState("");

  useEffect(() => {
    if(date) {
      API.get(`/booking/available?date=${date}`)
        .then(res => setAvailableSeats(res.data))
        .catch(err => console.log(err));
    }
  }, [date]);

  const handleBooking = async () => {
    try {
      const res = await API.post("/booking/book", { date, seat, batch: "batch1", type: "designated", userId: "123" });
      alert(res.data.msg);
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.msg || "Error booking");
    }
  };

  return (
    <div>
      <h2>Book Seat</h2>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <div>
        {availableSeats.map((s) => (
          <button key={s} onClick={() => setSeat(s)}>{s}</button>
        ))}
      </div>
      <button onClick={handleBooking} disabled={!seat}>Book</button>
    </div>
  );
}