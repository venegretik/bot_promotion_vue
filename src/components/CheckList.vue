<template>
  <div class="tabs_main">
    <ul class="tabs_list ctrl--scroll">
      <li class="tabs_item"><span role="presentation" class="tabs_link -is--selected" title="Все" @click="() => this.checkFilterFunc('all')">Все</span></li>
      <li class="tabs_item"><span role="presentation" class="tabs_link" title="Принятые" @click="() => this.checkFilterFunc('сonfirmed')">Принятые<span
          class="tabs_counter -is--template-success">{{ getListLength("confirmed") }}</span></span></li>
      <li class="tabs_item"><span role="presentation" class="tabs_link" title="Отклоненные" @click="() => this.checkFilterFunc('canceled')">Отклоненные<span
          class="tabs_counter -is--template-failed">{{ getListLength("canceled") }}</span></span></li>
    </ul>
  </div>
  <div class="profile_receipts_list ctrl--scroll" v-if="checkFilterList.length">
    <div class="cmp_table">
      <div class="cmp_table-body">
        <div class="cmp_table-row -is--status-failed" v-for="(item, count) in checkFilterList">
          <div class="cmp_table-col -col--score"><strong class="cmp_table-points">{{ count }}</strong></div>
          <div class="cmp_table-col -col--date"><span class="cmp_table-title">{{ getDate(item.date_register)  }}</span><span
              class="cmp_table-label">{{ item.check_summ + " руб." }}</span></div>
          <div :class="['cmp_table-col', '-col--status', getStatusClass(item.status)]"><span class="cmp_table-title"><span class="cmp_table-status">{{ getStatusTitle(item.status) }}<small
              style="display: block; font-size: 12px;">{{ getStatusDesc(item.status) }}</small></span></span>
          </div>
          <div class="cmp_table-col -col--preview"><span class="cmp_table-label"><span role="presentation"
                                                                                         class="cmp_table-link" @click="()=>{
                                                                                           getModalData(item._id);
                                                                                           modalOpen();
                                                                                         }">Посмотреть чек</span></span>
          </div>
        </div>
      </div>
    </div>
  </div>
  <EmptyList v-else/>
  <ModalContainer :active-modal="activeModal" @switchModal="modalOpen">
      <CheckModal :modal-data="modalData" :active-modal="activeModal" @switchModal="modalOpen"/>
  </ModalContainer>
</template>

<script>
import {mapMutations, mapState} from "vuex";
import EmptyList from "@/components/EmptyList.vue";
import ModalContainer from "@/components/ModalContainer.vue";
import FormQuestion from "@/components/FormQuestion.vue";
import CheckModal from "@/components/CheckModal.vue";

export default {
  components: {CheckModal, FormQuestion, ModalContainer, EmptyList},
  data(){
    return{
      activeModal: false,
      modalData: {}
    }
  },
  methods:{
    ...mapMutations({
      checkFilterFunc: "checkInfo/checkFilterFunc"
    }),
    modalOpen(){
      this.activeModal = !this.activeModal
      if(!this.activeModal)
        this.modalData = {}
    },
    getModalData(idCheck){
        this.modalData = this.checkFilterList.filter(el=> el._id === idCheck)[0]
    },
    getDate(dateString){
      const date = new Date(dateString);
      const yyyy = date.getFullYear();
      let mm = date.getMonth() + 1; // Months start at 0!
      let dd = date.getDate();

      if (dd < 10) dd = '0' + dd;
      if (mm < 10) mm = '0' + mm;

      return dd + '.' + mm + '.' + yyyy;
    },
    getStatusTitle(statusType){
      switch (statusType){
        case "consideration":
          return "На расмотрении"
        case "confirmed":
          return "Подтверждён"
        default:
          return "Отклонён"
      }
    },
    getStatusClass(statusType){
        switch (statusType){
          case "consideration":
            return "status_consideration"
          case "confirmed":
            return "status_confirmed"
          default:
            return "status_canceled"
        }
    },
    getStatusDesc(statusType){
      switch (statusType){
        case "consideration":
          return "На расмотрении, ожидайте, скоро статус изменится"
        case "confirmed":
          return "Данный чек проверен и является настоящим"
        default:
          return "Чек не найден в Налоговой — загрузите чек еще раз и будьте внимательны при заполнении формы"
      }
    },
    getListLength(typeStatus){
        return this.checkList.filter((el) => el.status === typeStatus).length
    }
  },
  computed:{
    ...mapState({
      checkList: state => state.checkInfo.checkList,
      checkFilterList: state => state.checkInfo.checkFilterList,
    })
  },
  mounted() {
    this.activeModal = false
    this.checkFilterFunc("all");
  }
}
</script>

<style scoped>
.tabs_main {
  padding: 0 24px;
  border-bottom: 1px solid #eee;
}

.tabs_list {
  padding: 0;
  white-space: nowrap;
}

.tabs_item {
  position: relative;
  display: inline-block;
  cursor: pointer;
}

.tabs_item:not(:last-child) {
  -webkit-margin-end: 5%;
  margin-inline-end: 5%;
}

.tabs_link {
  font-size: 12px;
  display: inline-block;
  padding: 26px 0 14px;
  font-weight: 700;
  transition: color .4s linear;
}

.tabs_counter {
  display: inline-block;
  min-width: 14px;
  font-size: 10px;
  padding: 3px 3px 2px;
  border-radius: 6px;
  color: #fff;
  line-height: 1;
  -webkit-margin-start: .4em;
  margin-inline-start: .4em;
  text-align: center;
}

.tabs_counter.-is--template-success {
  background-color: #219653;
}

.tabs_counter.-is--template-failed {
  background-color: #eb5757;
}

.status_confirmed{
  color: #219653!important;
}

.profile_receipts_list {
  max-height: 620px;
  padding: 0 12px;
  overflow-y: auto;
}

.cmp_table {
  position: relative;
  display: block;
  text-align: start;
}

.profile_receipts_list .cmp_table-row {
  align-items: center;
}

.cmp__table-body .cmp_table-row {
  border-bottom: 1px solid #eee;
}

.cmp_table-row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 12px 0;
}

.profile_receipts_list .cmp_table-col.-col--score{
  flex-basis: 45px;
  flex-grow: 0;
  width: 45px;
  text-align: center;
}

.cmp_table-col {
  position: relative;
  flex-basis: 0;
  flex-grow: 1;
  padding: 6px;
}

.profile_receipts_list .cmp_table-col.-col--date {
  flex-grow: 0;
}

.profile_receipts_list .cmp_table-col.-col--date {
  min-width: 120px;
}

.profile_receipts_list .cmp_table-col.-col--preview {
  max-width: 110px;
}

.cmp_table-label {
  display: block;
  margin: 4px 0;
  color: #a9acb5;
  font-size: 12px;
  cursor: pointer;
  font-weight: 400;
}

.-is--status-failed .-col--status{
  color: #eb5757;
}
</style>
