import http from "./http.js";
import config from "./setupApi";
import configUser from "./userApi"
const api = {
    //defaultUrl: "http://127.0.0.1:3000/",
    defaultUrl: "https://elfbarbot.ru:8080/",
    config,
    configUser,
    async init(url, tg_id){
        http.setbaseUrl(url)
        if(url === this.defaultUrl + "api"){
            if(!this.accessToken){
                await this.configUser.getUserToken(tg_id).then((result)=>{
                    this.accessToken = result.data.jwt_token
                    http.defaults.headers.common = {'Authorization': `Bearer ${this.accessToken}`}
                })
            }
        }
    }
}
export default api
