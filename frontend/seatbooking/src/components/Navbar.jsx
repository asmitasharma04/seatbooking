import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={{
      padding: "15px",
      background: "#222",
      color: "white",
      display: "flex",
      justifyContent: "space-between"
    }}>
      <h3>Seat Booking System</h3>
      <div>
        <button onClick={() => navigate("/dashboard")}>Dashboard</button>
        <button onClick={() => navigate("/weekly")}>Weekly</button>
        <button onClick={() => navigate("/holidays")}>Holidays</button>
        <button onClick={() => navigate("/release")}>Release</button>
        <button onClick={logout}>Logout</button>
      </div>
    </div>
  );
}