import http from "./http";

const config = {
    async getUserInfo(params){
        return await http.get(`/current_user/`);
    },
    async getUserToken(param){
        return await http.get(`/get_token/?tg_id=${param}`);
    },
    async setUserData(param){
        return await http.post(`/set_user_info/`, {...param});
    },
    async getUserCheck(param){
        return await http.get(`/checks/`);
    },
    async getContest(param){
        return await http.get(`/contests/`);
    },
    async getContestWinner(param){
        return await http.get(`/contest/winners/?id_contest=${param}`);
    },
    async getParticipationList(param){
        return await http.get(`/participation/list`);
    },
    async createCheck(param){
        return await http.post(`/form_create_check/`, {...param});
    },
    async createQuestion(param){
        return await http.post(`/create_question/`, {...param});
    },
    async createPayment(param){
        return await http.post(`/create_payments/`, {...param});
    },
    async getQrCode(param){
        return await http.get(`/get_qr_code/`);
    },
    async createQrCode(param){
        return await http.post(`/create_qr_code/`, {...param});
    },
    async statusQrCode(param){
        return await http.get(`/check_status_qr_code/?qr_number=${param}`);
    }
};

export default config
