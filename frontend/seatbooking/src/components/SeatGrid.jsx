export default function SeatGrid({ bookSeat, bookedSeats = [] }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(10,60px)",
      gap: "10px",
      marginTop: "20px"
    }}>
      {[...Array(50)].map((_, i) => {
        const seat = i + 1;
        const isBooked = bookedSeats.includes(seat);
        return (
          <div
            key={seat}
            onClick={() => !isBooked && bookSeat(seat)}
            style={{
              height: 50,
              background: isBooked ? "red" : seat <= 40 ? "#90ee90" : "#ffa500",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: isBooked ? "not-allowed" : "pointer",
              borderRadius: "6px",
              color: isBooked ? "white" : "black",
              opacity: isBooked ? 0.7 : 1
            }}
          >
            {seat}
          </div>
        );
      })}
    </div>
  );
}