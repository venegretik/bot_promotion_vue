import axios from 'axios';
import api from "@/store/api/api";
import configUser from "@/store/api/userApi";
export const userInfo = {
    state: () => ({
       userInformation:{

       },
        formQuestion:{

        },
        tg_id: 0,
        errorMessage:{

        }
    }),
    getters: {

    },
    mutations:{
        setUserInformation:(state, user)=>{
            state.userInformation = user;
        },
        setTgId:(state, tg_id) =>{
            state.tg_id = tg_id;
        },
        setFormQuestion: (state, form_data)=>{
            state.formQuestion = {
                email: form_data.email,
                telephone: form_data.telephone,
                name: form_data.name
            }
        }
    },
    actions: {
        async GetUserInfo({state, commit, dispatch}){
            if (state.tg_id){
                console.log(state.tg_id)
                await api.init(api.defaultUrl + "api", state.tg_id).then(async ()=>{
                    let user = await api.configUser.getUserInfo();
                    commit('setUserInformation', user.data)
                    commit('setFormQuestion', user.data)
                })
            }
        },
        async SetUserInfo({state, commit, dispatch}){
            api.init(api.defaultUrl + "api", state.tg_id).then(async ()=>{
                await api.configUser.setUserData(state.userInformation).then((res)=>{
                    alert(res.data.message)
                    commit('setFormQuestion', state.userInformation)
                }).catch((err)=>{
                    alert("Что-то пошло не так")
                    state.errorMessage = {...err.response.data}
                });
            })
        },
        async createQuestion({state, commit, dispatch}){
            api.init(api.defaultUrl + "api", state.tg_id).then(async ()=>{
                state.formQuestion.date_reg = Date.now()
                await api.configUser.createQuestion(state.formQuestion).then((res)=>{
                    alert(res.data.message)
                }).catch((err)=>{
                    alert(err.data.message)
                })
            })
        }
    },
    namespaced: true
}
