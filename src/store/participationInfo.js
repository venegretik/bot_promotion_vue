import api from "@/store/api/api";

export const participationInfo = {
    state: () => ({
        participationList: [

        ],
        participationFilterList:[

        ],
        paymentsForm:{

        },
        errorMessage:{

        },
        errorsRequest: false
    }),
    getters: {

    },
    mutations: {
        participationFilterFunc(state, status){
            if(status !== "all"){
                state.participationFilterList = state.participationList.filter((el) => el.type === status);
            }
            else{
                state.participationFilterList = [...state.participationList];
            }
        },
        setPaymentFormData(state, data){
            state.paymentsForm = {
                name: data.name,
                lastname: data.lastname,
                telephone: data.telephone,
                bonus_count: data.bonus_count,
                name_shop: data.name_shop,
                user_tg_id: data.user_tg_id,
                lead_id_bitrix: data.lead_id_bitrix,
                code_store: data.code_store
            }
            if(!state.paymentsForm.bonus_count){
                state.paymentsForm.bonus_count = 0
            }
        }
    },
    actions: {
        async getParticipationList({state, commit, dispatch}){
            api.init(api.defaultUrl + "api").then(async ()=>{
                await api.configUser.getParticipationList().then((res)=>{
                    state.participationList = [...res.data];
                    console.log(res.data)
                });
            })
        },
        async createPayment({state, commit, dispatch}){
            return api.init(api.defaultUrl + "api").then(async ()=> {
                await api.configUser.createPayment(state.paymentsForm).then((res)=>{
                    state.paymentsForm.bonus_count = 0
                    alert(res.data.message)
                    state.errorsRequest = false
                }).catch((err)=>{
                    console.log(err)
                    state.errorsRequest = true
                    state.errorMessage = {...err.response.data}
                    return new Error("New error message", { cause: err })
                });
            });
        }
    },
    namespaced: true
}
