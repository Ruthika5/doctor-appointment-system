import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { bookAppointment } from "../utils/api";
import Navbar from "../components/Navbar";

const BookAppointment = () => {
  const { id } = useParams(); // doctor ID
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await bookAppointment({ doctor: id, date, time }, token);
      alert("Appointment booked!");
      navigate("/appointments");
    } catch (err) {
      alert(err.response?.data?.message || "Error booking appointment");
    }
  };

  return (
    <div>
      <Navbar />
      <h2>Book Appointment</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />
        <button type="submit">Book</button>
      </form>
    </div>
  );
};

export default BookAppointment;
