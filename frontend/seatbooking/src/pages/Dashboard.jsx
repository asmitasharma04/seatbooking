import { useState, useEffect } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import SeatGrid from "../components/SeatGrid";

export default function Dashboard() {
  const [date, setDate] = useState("");
  const [bookedSeats, setBookedSeats] = useState([]);
  const [userBatch, setUserBatch] = useState("");

  // Fetch user batch from token (optional, for real logic)
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        setUserBatch(payload.batch || "batch1");
      } catch {}
    }
  }, []);

  // Fetch booked seats for selected date
  useEffect(() => {
    if (date) {
      API.get(`/booking/available?date=${date}`)
        .then(res => {
          const allSeats = Array.from({ length: 50 }, (_, i) => i + 1);
          const booked = allSeats.filter(s => !res.data.availableSeats.includes(s));
          setBookedSeats(booked);
        })
        .catch(() => setBookedSeats([]));
    } else {
      setBookedSeats([]);
    }
  }, [date]);

  const bookSeat = async (seat) => {
    if (!date) {
      alert("Please select a date first");
      return;
    }
    // Prevent booking on weekends (holidays)
    const bookingDate = new Date(date);
    const day = bookingDate.getDay(); // 0 = Sunday, 6 = Saturday
    if (day === 0 || day === 6) {
      alert("Booking is not allowed on weekends (holidays).");
      return;
    }
    const batch = userBatch || "batch1";
    const type = seat > 40 ? "floater" : "designated";

    // Non-designated booking rule (frontend check)
    if (type === "floater") {
      // Only allow booking after 3PM for next working day
      const now = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(now.getDate() + 1);
      const isNextDay = bookingDate.toDateString() === tomorrow.toDateString();
      if (now.getHours() < 15) {
        alert("Floater seats can only be booked after 3PM for next working day.");
        return;
      }
      if (!isNextDay) {
        alert("Floater seats can only be booked for the next working day.");
        return;
      }
    }

    try {
      await API.post("/booking/book", { seat, date, batch, type });
      alert("Booked Successfully");
      API.get(`/booking/available?date=${date}`)
        .then(res => {
          const allSeats = Array.from({ length: 50 }, (_, i) => i + 1);
          const booked = allSeats.filter(s => !res.data.availableSeats.includes(s));
          setBookedSeats(booked);
        });
    } catch (err) {
      alert(err.response?.data?.msg || "Booking failed");
    }
  };

  return (
    <>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <h2>Dashboard</h2>
        <input type="date" onChange={e => setDate(e.target.value)} />
        <SeatGrid bookSeat={bookSeat} bookedSeats={bookedSeats} />
      </div>
    </>
  );
}