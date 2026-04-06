import React from "react";
import { useNavigate } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();

  const book = () => {
    navigate(`/book/${doctor._id}`);
  };

  return (
    <div style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
      <h3>{doctor.name}</h3>
      <p>Specialization: {doctor.specialization}</p>
      <p>Email: {doctor.email}</p>
      <button onClick={book}>Book Appointment</button>
    </div>
  );
};

export default DoctorCard;
