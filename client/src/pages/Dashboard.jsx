import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import DoctorCard from "../components/DoctorCard";
import { getDoctors } from "../utils/api";

const Dashboard = () => {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    const fetchDoctors = async () => {
      const res = await getDoctors();
      setDoctors(res.data);
    };
    fetchDoctors();
  }, []);

  return (
    <div>
      <Navbar />
      <h2>Doctors</h2>
      {doctors.map((doc) => (
        <DoctorCard key={doc._id} doctor={doc} />
      ))}
    </div>
  );
};

export default Dashboard;
