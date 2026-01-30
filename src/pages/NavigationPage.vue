<template>
  <div class="navigation_full container">
    <ul>
        <li><router-link to="/account"><img src="@/assets/navigation/account.svg" alt=""/>Личный кабинет</router-link></li>
        <li><button @click="setFormRegisterOpen"><img src="@/assets/navigation/faq.svg" alt=""/>Зарегистрировать чек</button></li>
        <li><router-link to="/history"><img src="@/assets/navigation/history_events.svg" alt=""/>История участия</router-link></li>
        <li><router-link to="/checks"><img src="@/assets/navigation/check.svg" alt=""/>Мои чеки</router-link></li>
        <li><router-link to="/orders"><img src="@/assets/navigation/prizes.svg" alt=""/>Оформить выплату</router-link></li>
        <li><router-link to="/promotion_rules"><img src="@/assets/navigation/rules.svg" alt=""/>Правила акции</router-link></li>
        <li><router-link to="/faq"><img src="@/assets/navigation/faq.svg" alt=""/>Вопросы и ответы</router-link></li>
        <li><button @click="modalQuestionOpen"><img src="@/assets/navigation/ask_quetion.svg" alt=""/>Задать вопрос</button></li>
    </ul>
  </div>
  <ModalContainer :active-modal="formRegisterOpen" @switchModal="setFormRegisterOpen">
    <div v-if="new_qr_code_number === 0" class="qrcode_scanner">
      <h2 class="title_middle">Отсканируйте QR-код</h2>
      <qrcode-stream @detect="onDetect"></qrcode-stream>
    </div>
    <FormRegisterCheck v-else/>
  </ModalContainer>
  <ModalContainer :active-modal="activeModal" @switchModal="modalQuestionOpen">
    <FormQuestion/>
  </ModalContainer>
</template>

<script>

import {defineComponent} from "vue";
import FormQuestion from "@/components/FormQuestion.vue";
import ModalContainer from "@/components/ModalContainer.vue";
import FormRegisterCheck from "@/components/FormRegisterCheck.vue";
import {mapActions, mapMutations, mapState} from "vuex";
import { QrcodeStream, QrcodeDropZone, QrcodeCapture } from 'vue-qrcode-reader'
export default defineComponent({
  data(){
    return{
      activeModal: false,
      activeRegisterModal: false
    }
  },
  computed:{
    ...mapState({
      formRegisterOpen: state => state.checkInfo.formRegisterOpen,
      userInformation: state => state.userInfo.userInformation,
      qr_codes_info: state => state.checkInfo.qr_codes_info,
      new_qr_code_number: state => state.checkInfo.new_qr_code_number
    })
  },
  components: {FormRegisterCheck, ModalContainer, FormQuestion, QrcodeStream,},
  methods:{
    modalRegisterOpen(){
      this.activeRegisterModal = !this.activeRegisterModal
    },
    modalQuestionOpen(){
      this.activeModal = !this.activeModal
    },
    ...mapMutations({
      setFormRegisterOpen: "checkInfo/setFormRegisterOpen",
      setQrCodeNumber: "checkInfo/setQrCodeNumber"
    }),
    ...mapActions({
      createQrCode: "checkInfo/createQrCode",
      statusQrCode: "checkInfo/statusQrCode"
    }),
    onDetect (detectedCodes) {
      if (detectedCodes[0]){
        try{
          let qr_code = detectedCodes[0].rawValue.split('=')[1]
          this.setQrCodeNumber(qr_code);
          this.statusQrCode().then((el) => {
          });
        }
        catch (err){
          alert("Произошла ошибка, попробуйте снова")
        }
      }
      else {
        alert("qr код не распознан, попробуйте ещё раз")
      }
    }
  },
  mounted() {
    this.activeModal = false
  }
})
</script>

<style scoped>
  .navigation_full ul{
    display: flex;
    flex-wrap: wrap;
    row-gap: var(--item-margin);
    justify-content: center;
    list-style: none;
  }
  .navigation_full ul li{
    width: 100%;
    border-radius: 5px;
    background: #eceff2;
  }

  .navigation_full ul li a, button{
    display: flex;
    padding: 5px 15px;
    text-decoration: none;
    color: #000;
    font-family: var(--font-famaly);
    font-size: 16px;
    cursor: pointer;
    font-weight: 400;
    align-items: center;
    column-gap: 10px;
    flex-basis: 100%;
  }

  .qrcode_scanner{
    display: flex;
    align-items: center;
    flex-direction: column;
  }
</style>
