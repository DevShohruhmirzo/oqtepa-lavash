import axios from "axios"

const mainUrl = axios.create({
    baseURL: process.env.REACT_APP_API_URL || "http://localhost:8000"
})

mainUrl.interceptors.request.use((req) => {
    if (localStorage.getItem("x-auth-token")) {
      req.headers.token = localStorage.getItem("x-auth-token");
    }
    return req;
});
  

export default mainUrl