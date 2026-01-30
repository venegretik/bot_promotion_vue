import axios from "axios";
const http = axios.create({
})
let setbaseUrl = (url) =>{
    http.defaults.baseURL = url
}
http.setbaseUrl = setbaseUrl
export default http
