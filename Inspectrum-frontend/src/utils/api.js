import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.MODE === "development"
        ? "http://localhost:3000/api"   // local backend
        : "https://inspectrum-backend-273ac3c9958e.herokuapp.com/api", // prod backend
});

export default API;
