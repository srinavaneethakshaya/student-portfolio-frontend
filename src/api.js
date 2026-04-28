import axios from "axios";

const API = axios.create({
  baseURL: "student-portfolio-backend-production.up.railway.app"
});

export default API;