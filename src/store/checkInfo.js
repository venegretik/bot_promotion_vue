import api from "@/store/api/api";

export const checkInfo = {
    state: () => ({
        checkList: [

        ],
        formRegisterOpen: false,
        checkFilterList:[

        ],
        formCheckRegister:{
            fio: "",
            date_reg:"",
            check_summ: "",
            check_fn: "",
            check_fd: "",
            check_fp: "",
        },
        errorsMessage:{

        },
        qr_codes_info:[],
        new_qr_code_number: 0
    }),
    getters: {

    },
    mutations:{
        checkFilterFunc(state, status){
            if(status !== "all"){
                state.checkFilterList = state.checkList.filter((el) => el.status === status);
            }
            else{
                state.checkFilterList = [...state.checkList];
            }
        },
        setFormRegisterOpen(state){
            state.formRegisterOpen = !state.formRegisterOpen;
            if(!state.formRegisterOpen){
                state.new_qr_code_number = 0;
            }
        },
        setQrCodeNumber(state, new_qr_code_number){
            state.new_qr_code_number = new_qr_code_number
        }
    },
    actions: {
        async GetCheckList({state, commit, dispatch}){
            api.init(api.defaultUrl + "api").then(async ()=>{
                await api.configUser.getUserCheck().then((res)=>{
                    state.checkList = [...res.data];
                });
            })
        },
        async CreateCheck({state, commit, dispatch}){
            api.init(api.defaultUrl + "api").then(async () =>{
                state.formCheckRegister.date_reg = Date.now();
                state.formCheckRegister.qr_code = state.new_qr_code_number
                state.formCheckRegister.code_store = state.formCheckRegister.qr_code.split('-')[0];
                console.log(state.formCheckRegister);
                await api.configUser.createCheck(state.formCheckRegister).then((res)=>{
                    commit('setFormRegisterOpen');
                    state.errorsMessage = {}
                    alert("Форма успешно отправлена")
                    state.checkList = {...res.data};
                    state.qr_codes_info.splice(0,1);
                    state.new_qr_code_number = 0
                }).catch((err) =>{
                    if(err.response.data.name){
                        state.errorsMessage = {formError: "Ошибка отправки запроса"}
                    }
                    else {
                        state.errorsMessage = {...err.response.data}
                    }
                });
            });
        },
        async getQrCode({state, commit, dispatch}){
            api.init(api.defaultUrl + "api").then(async () =>{
                await api.configUser.getQrCode().then((res)=>{
                    state.qr_codes_info = [...res.data];
                    if(state.qr_codes_info[0]){
                        commit('setQrCodeNumber', state.qr_codes_info[0].qr_number);
                    }
                    else{
                        commit('setQrCodeNumber', 0);
                    }
                }).catch((err)=>{
                    alert("Произошла ошибка при получении информации о qr кодах, повторите попытку позже")
                });
            });
        },
        async createQrCode({state, commit, dispatch}){
            await api.init(api.defaultUrl + "api").then(async ()=>{
                await api.configUser.createQrCode({
                    qr_number: state.new_qr_code_number,
                    front_req: true
                }).then((res)=>{
                    dispatch('getQrCode')
                }).catch((err)=>{
                    alert("Произошла ошибка при создании информации о qr кодах, повторите попытку позже")
                });
            });
        },
        async statusQrCode({state, commit, dispatch}){
            await api.init(api.defaultUrl + "api").then(async ()=>{
                await api.configUser.statusQrCode(state.new_qr_code_number).catch((err)=>{
                    state.new_qr_code_number = 0;
                    alert("Qr код не действителен, повторите попытку с другим Qr кодом")
                });
            });
        }
    },
    namespaced: true
}
