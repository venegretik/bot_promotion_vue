<script>
import {mapActions, mapMutations} from "vuex";
import ModalContainer from "@/components/ModalContainer.vue";
import ErrorModals from "@/components/ErrorModals.vue";
export default {
  components: {ErrorModals, ModalContainer},
  data() {
    return {
      activeModal: false,
      errorModal: false
    }
  },
  methods:{
    ...mapActions({
      GetUserInfo: 'userInfo/GetUserInfo',
      getQrCode: 'checkInfo/getQrCode'
    }),
    ...mapMutations({
      setTgId: 'userInfo/setTgId',
    }),
    switchModal(){
      this.errorModal = !this.errorModal
    }
  },
  mounted() {
    let urlParams = new URLSearchParams(window.location.search);
    if(urlParams.has('tg_id')){
      this.setTgId(urlParams.get('tg_id'))
      this.GetUserInfo().then(()=>{
          this.getQrCode();
      });
    }
    else{
      this.errorModal = true
    }
  }
}
</script>

<template>
  <main class="cmp_layout-container">
    <router-view>

    </router-view>
    <ModalContainer :active-modal="errorModal" @switchModal="switchModal">
        <ErrorModals/>
    </ModalContainer>
  </main>
</template>

<style>
:root{
  --item-margin: 10px;
  --base-box-shadow: 0 1px 4px 0 rgba(0, 0, 0, .2);
  --base-color: #323b41;
  --font-famaly: 'Montserrat';
}

html{
  font-family: var(--font-famaly);
}

@font-face {
  font-family: 'Montserrat';
  src: url('@/assets/fonts/Montserrat-Regular.ttf');
}

</style>
