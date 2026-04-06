import axios from "axios";

const API_URL = "http://localhost:5000/api";

export const registerUser = (data) =>
  axios.post(`${API_URL}/auth/register`, data);
export const loginUser = (data) => axios.post(`${API_URL}/auth/login`, data);
export const getDoctors = () => axios.get(`${API_URL}/doctors`);
export const bookAppointment = (data, token) =>
  axios.post(`${API_URL}/doctors/book`, data, {
    headers: { Authorization: `Bearer ${token}` },
  });
export const getAppointments = (token) =>
  axios.get(`${API_URL}/doctors/appointments`, {
    headers: { Authorization: `Bearer ${token}` },
  });
