import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getAppointments } from "../utils/api";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      const token = localStorage.getItem("token");
      const res = await getAppointments(token);
      setAppointments(res.data);
    };
    fetchAppointments();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Your Appointments</h2>
      {appointments.map((appt) => (
        <div
          key={appt._id}
          style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}
        >
          <p>Doctor: {appt.doctor.name}</p>
          <p>Date: {new Date(appt.date).toLocaleDateString()}</p>
          <p>Time: {appt.time}</p>
          <p>Status: {appt.status}</p>
        </div>
      ))}
    </div>
  );
};

export default Appointments;
