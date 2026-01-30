<template>
  <form>
    <fieldset class="form_fieldset">
      <div class="form_group">
        <label class="form_label">Имя</label>
        <div class="form_field">
          <input id="feedback_additional_data_first_name" name="purcase[name]" type="text" required="" label="Имя" placeholder="Имя" class="form_input" v-model="paymentsForm.name">
        </div>
      </div>
      <div class="form_group">
        <label class="form_label">Фамилия</label>
        <div class="form_field">
          <input id="feedback_additional_data_last_name" name="purcase[lastname]" type="text" required="" label="Фамилия" placeholder="Фамилия" class="form_input" v-model="paymentsForm.lastname">
        </div>
      </div>
      <div class="form_group">
        <label class="form_label">Название магазина</label>
        <div class="form_field">
          <input id="feedback_additional_data_name_shop" name="purcase[name_shop]" type="text" required="" label="Имя" placeholder="Название магазина" class="form_input" v-model="paymentsForm.name_shop">
        </div>
      </div>
      <div class="form_group">
        <label class="form_label">Банк</label>
        <div class="form_field">
          <input id="feedback_additional_data_bank" name="purcase[bank]" type="text" required="" label="Банк" placeholder="Банк" class="form_input" value="" v-model="paymentsForm.bank">
        </div>
      </div>
      <div class="form_group">
        <label class="form_label">Телефон</label>
        <div class="form_field">
          <input id="feedback_additional_data_telephone" name="purcase[telephone]" type="text" required="" label="Телефон" placeholder="Телефон" class="form_input" v-model="paymentsForm.telephone">
        </div>
      </div>
      <div class="form_group">
        <label class="form_label">Сумма выплаты</label>
        <div class="form_field">
          <input id="feedback_additional_data_telephone" name="purcase[bonus_count]" disabled  type="text" required="" label="Сумма выплаты" placeholder="Сумма выплаты" class="form_input" v-model="paymentsForm.bonus_count">
        </div>
      </div>
      <div class="error_list">
        <p v-for="(value, item) in errorMessage" class="error_item">{{ value}} </p>
      </div>
      <div class="form_field">
        <button class="btn btn--default -s--size-default -s--compact-large" title="Сохранить" type="button" @click="formCreate">Сохранить</button>
      </div>
    </fieldset>
  </form>
</template>

<script>
import {mapActions, mapMutations, mapState} from "vuex";

export default {
  computed:{
    ...mapState({
      userInformation: state => state.userInfo.userInformation,
      paymentsForm: state => state.participationInfo.paymentsForm,
      errorMessage: state => state.participationInfo.errorMessage,
      errorsRequest: state => state.participationInfo.errorsRequest
    })
  },
  methods:{
    ...mapMutations({
      setPaymentFormData: "participationInfo/setPaymentFormData"
    }),
    ...mapActions({
      createPayment: "participationInfo/createPayment"
    }),
    formCreate(){
      this.createPayment().then((el)=>{
        console.log(el)
        if(!this.errorsRequest){
          this.userInformation.bonus_count = 0
          this.$router.push('/')
        }
      })
    }
  },
  mounted() {
    this.setPaymentFormData(this.userInformation)
  }
}
</script>

<style>
.error_list{
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
}
.error_item{
  font-size: 14px;
  color: #eb5757;
}
.form_group{
  margin-bottom: 30px!important;
}
</style>
