<template>
  <form @submit.prevent>
    <h2 class="title_middle">Зарегистрировать чек</h2>
    <div class="form_group">
      <label class="form_label" for="receipt_additional_data_s">Сумма чека</label>
      <div class="form_field">
        <input id="receipt_additional_data_s" name="check_summ" minlength="2"  type="number" required label="Сумма чека" placeholder="000.00" aria-label="000.00" step="any" class="form_input" v-model="formCheckRegister.check_summ">
      </div>
    </div>
    <div class="form_group">
      <label class="form_label" for="receipt_additional_data_file">QR код</label>
      <div class="form_field">
        <input id="receipt_additional_data_file" name="qr_code" type="text" required="" label="Фото чека" placeholder="Фискальный признак документа" aria-label="Фискальный признак документа" class="form_input" disabled v-model="new_qr_code_number">
      </div>
    </div>
    <div class="form_group">
      <label class="form_label" for="receipt_additional_data_file">Фото чека</label>
      <div class="form_field">
        <input id="receipt_additional_data_file" name="check_file" type="file" required="" label="Фото чека" placeholder="Фискальный признак документа" aria-label="Фискальный признак документа" class="form_input" @change="form_file">
      </div>
    </div>
    <div class="error_list">
      <p v-for="(value, item) in errorsMessage" class="error_item">{{ value}} </p>
    </div>
    <br>
    <button @click="form_valid" class="btn btn--default -s--size-default -s--compact-large" title="Отправить" type="submit" style="--font-weight: 400;">Отправить</button>
    <hr>
    <!--<div class="qrcode_scanner_navigation">
      <a href="#scanner" class="qrcode_scanner_navigation_item" title="Назад к сканеру чека" style="--font-weight: 400;">
        <span class="qrcode_scanner_navigation_icon">
          <img src="@/assets/icons/qr_back.svg" alt="Назад к сканеру чека">
        </span>
        <span class="qrcode_scanner_navigation_title">Назад к сканеру чека</span>
      </a>
    </div>-->
  </form>
</template>

<script>
import "@/assets/forms.css";
import {mapActions, mapMutations, mapState} from "vuex";
export default {
  computed:{
    ...mapState({
        userInformation: state => state.userInfo.userInformation,
        formCheckRegister: state => state.checkInfo.formCheckRegister,
        errorsMessage:  state => state.checkInfo.errorsMessage,
        qr_codes_info: state => state.checkInfo.qr_codes_info,
        new_qr_code_number: state => state.checkInfo.new_qr_code_number
    })
  },
  methods:{
    form_valid(){
      this.formCheckRegister.fio = this.userInformation.name + " " + this.userInformation.lastname + " " + this.userInformation.surname;
      this.formCheckRegister.user_tg_id = this.userInformation.user_tg_id;
      this.formCheckRegister.code_store = this.userInformation.code_store;
      this.formCheckRegister.balans_user = this.userInformation.bonus_count;
      this.formCheckRegister.lead_id_bitrix = this.userInformation.lead_id_bitrix;
      this.formCheckRegister.name_shop = this.userInformation.name_shop;
      this.formCheckRegister.store_address = this.userInformation.store_address;
      this.formCheckRegister.INN_shop = this.userInformation.INN_shop;
      this.CreateCheck()
    },
    form_file(val){
      const reader = new FileReader();
      reader.onload = (event) => {
        this.formCheckRegister.check_file = event.target.result.split(',')[1];
      }
      reader.readAsDataURL(val.target.files[0]);
    },
    ...mapActions({
      CreateCheck: "checkInfo/CreateCheck"
    }),
    ...mapMutations({
      setFormRegisterOpen: "checkInfo/setFormRegisterOpen"
    })
  }
}
</script>

<style scoped>
form {
  max-width: 340px;
  margin: 24px auto;
  text-align: start;
}

.qrcode_scanner_navigation {
  display: flex;
  max-width: 360px;
  margin: 28px auto;
  text-align: center;
}
.qrcode_scanner_navigation_item {
  position: relative;
  display: flex;
  text-decoration: none;
  flex-basis: 0;
  flex-grow: 1;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  color: var(--color);
  cursor: pointer;
  transition: opacity .3s;
}
.qrcode_scanner_navigation_icon {
  display: flex;
  width: 36px;
  height: 36px;
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background-color: currentcolor;
  text-align: center;
}
.qrcode_scanner_navigation_title {
  min-width: 160px;
  padding: 16px;
}
.error_list{
  display: flex;
  flex-direction: column;
}
.error_item{
  font-size: 14px;
  color: #eb5757;
}
</style>
