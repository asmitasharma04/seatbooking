import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

export default function Weekly(){
  const [date,setDate]=useState("");
  const [data,setData]=useState([]);

  const fetchData=async()=>{
    const res=await API.get(`/booking/weekly/${date}`);
    setData(res.data);
  };

  return(
    <>
      <Navbar/>
      <div style={{padding:"20px"}}>
        <h2>Weekly Allocation</h2>
        <input type="date" onChange={e=>setDate(e.target.value)}/>
        <button onClick={fetchData}>View</button>

        {data.map(b=>(
          <div key={b._id}>
            {b.date} - Seat {b.seat}
          </div>
        ))}
      </div>
    </>
  );
}