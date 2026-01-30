import { createStore } from 'vuex';
import {checkInfo} from "@/store/checkInfo";
import {userInfo} from "@/store/userInfo";
import {contestInfo} from "@/store/contestInfo";
import {participationInfo} from "@/store/participationInfo";
import {allInfo} from "@/store/allInfo";
export default createStore({
    modules:{
        checkInfo,
        userInfo,
        contestInfo,
        participationInfo,
        allInfo
    }
});
