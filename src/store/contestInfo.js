import api from "@/store/api/api";

export const contestInfo = {
    state: () => ({
        contestList: [

        ],
        contestWinnerList:[

        ],
        id_contest: "",

    }),
    getters: {

    },
    mutations:{
        setIdContest:(state, id_contest) =>{
            state.id_contest = id_contest.target.value;
        }
    },
    actions:{
        async GetContestList({state, commit, dispatch}){
            api.init(api.defaultUrl + "api").then(async ()=>{
                await api.configUser.getContest().then((res)=>{
                    state.contestList = [...res.data];
                    if(res.data[0]){
                        state.id_contest = res.data[0]._id
                    }
                }).catch((err)=>{
                    console.log('dsawa');
                });
            });
        },
        async GetContestWinnerList({state, commit, dispatch}){
            api.init(api.defaultUrl + "api").then(async ()=>{
                await api.configUser.getContestWinner(state.id_contest).then((res)=>{
                    state.contestWinnerList = [...res.data];
                })
            })
        }
    },
    namespaced: true
}
