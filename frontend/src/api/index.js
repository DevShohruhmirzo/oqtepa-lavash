import axios from "axios"

const mainUrl = axios.create({
    baseURL: process.env.REACT_APP_API_URL || (process.env.NODE_ENV === "production" ? "https://oqtepa-lavash-api.onrender.com" : "http://localhost:8000")
})

mainUrl.interceptors.request.use((req) => {
    if (localStorage.getItem("x-auth-token")) {
      req.headers.token = localStorage.getItem("x-auth-token");
    }
    return req;
});
  

export default mainUrl