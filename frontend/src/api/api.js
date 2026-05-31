import axios from "axios"

const api = axios.create({
  baseURL: "http://localhost:8080/api/v1",
  withCredentials: true,
})

export default api

// import axios from "axios"

// const api = axios.create({
//   baseURL: "http://192.168.1.2:8080/api/v1",
//   withCredentials: true,
// })

// export default api