<template>
  <div class="webview_navigation__main">
    <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
  </div>
  <section class="check_declared">
      <div class="container">
        <div class="block check_declared_block">
          <h3 class="title__middle">Регистрация чека</h3>
          <span>Наведите камеру на&nbsp;QR&nbsp;код в&nbsp;чеке</span>
          <div class="qrcode_scanner -is--disabled">
              <div class="qrcode_scanner_wrap">
                <div class="qrcode_scanner__reader" id="qr-reader" style="height:100%;position: relative;">
                  <video id="vid" muted="true" playsinline="" style="width: 100%; height: 100%; display: block;"></video>
                  <img src="" alt="" id="img_capture"/>
                  <div :class="[errorVideo ? 'error_camera_view' : '', 'error_camera']">
                      <b>Доступ к камере заблокирован</b>
                      <p>Разрешите доступ к камере приложению</p>
                  </div>
                  <canvas id="qr-canvas" width="379" height="379" style="width: 379px; height: 379px; display: none;"></canvas>
                  <div style="display: none; position: absolute; top: 0px; z-index: 1; background: rgba(9, 9, 9, 0.46); color: rgb(255, 236, 236); text-align: center; width: 100%;">Scanner paused</div>
                  <button id="capture" :class="[errorVideo ? 'button_hidden' : '']" @click="PhotoSave">Сделать скриншот</button>
                </div>
                <div class="qrcode_scanner_enabled" style="display: none;">
                  <div class="qrcode_scanner_navigation">
                    <a href="#toggle" class="qrcode_scanner_navigation_item" title="Включить камеру" style="--color: #ffffff; --font-weight: 400;">
                        <span class="qrcode_scanner_navigation_icon">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none"><path d="M7.411 2A11.002 11.002 0 001 12c0 6.075 4.925 11 11 11s11-4.925 11-11c0-4.437-2.627-8.26-6.411-10M12 0v11" stroke="currentColor" stroke-width="2"/></svg>
                        </span>
                      <span class="qrcode_scanner_navigation_title">Включить камеру</span>
                    </a>
                  </div>
                </div>
                <div class="qrcode_scanner_error" style="display: none;">
                  <p>Нет доступа к камере устройства.</p>
                  <p>
                    <a href="#scanner" style="color: currentColor; text-decoration: underline;" onclick="window.location.reload()">Перезагрузите</a> страницу и разрешите использование камеры либо измените настройки сайта.
                  </p>
                </div>
                <div class="qrcode_scanner_inner">

                </div>
              </div>
          </div>
        </div>
      </div>
  </section>
  <ModalContainer @switchModal="OpenModal" :active-modal="activeModal">
      <h2 class="title_middle">Регистрация чека</h2>
      <span>Введите данные чека</span>
      <FormRegisterCheck />
  </ModalContainer>
</template>

<script>
import ModalContainer from "@/components/ModalContainer.vue";
import FormRegisterCheck from "@/components/FormRegisterCheck.vue";
import {mapActions, mapState} from "vuex";

export default {
  components: {FormRegisterCheck, ModalContainer},
  data(){
    return{
      canvas: null,
      photo: null,
      video: null,
      activeModal: true,
      errorVideo: false
    }
  },
  methods:{
    ...mapActions({
      CreateImageCheck: 'checkInfo/CreateImageCheck',
    }),
    OpenModal(){
      this.activeModal = !this.activeModal
    },
    onCameraFail(e){
      console.log('Camera did not work.', e); // Исключение на случай, если камера не работает
      this.errorVideo = true
    },
    clearPhoto() {
      const context = this.canvas.getContext("2d");
      context.fillStyle = "#AAA";
      context.fillRect(0, 0, this.canvas.width, this.canvas.height);

      const data = this.canvas.toDataURL("image/png");
      this.photo.setAttribute("src", data);
    },
    PhotoSave(){
      const width = 320,
          height = 240
      this.canvas = document.querySelector('#qr-canvas');
      this.context = this.canvas.getContext("2d");
      if (width && height) {
        this.canvas.width = width;
        this.canvas.height = height;
        this.context.drawImage(this.video, 0, 0, width, height);
        this.formCheckRegister.fio = this.userInformation.name + " " + this.userInformation.lastname + " " + this.userInformation.surname;
        this.formCheckRegister.check_file = this.canvas.toDataURL("image/png").split(",")[1];
        this.formCheckRegister.user_tg_id = this.userInformation.user_tg_id;
        this.CreateImageCheck();
      } else {
        this.clearPhoto();
      }
    }
  },
  computed:{
    ...mapState({
      formCheckRegister: state => state.checkInfo.formCheckRegister,
      userInformation: state => state.userInfo.userInformation
    }),
  },
  mounted() {
    const that = this
    this.video = document.querySelector("#vid");
    this.canvas = document.querySelector('#qr-canvas');
    navigator.getUserMedia = navigator.getUserMedia || navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.msGetUserMedia;
    window.URL = window.URL || window.webkitURL;
    navigator.getUserMedia({video: true}, async function(stream) {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: true });
      if ("srcObject" in that.video) {
        that.video.srcObject = mediaStream;
        console.log(that.video.srcObject)
        that.video.play();
      } else {
        that.video.src = URL.createObjectURL(mediaStream);
        console.log(that.video.src)
      }
    }, this.onCameraFail);
  },
}
</script>

<style scoped>
    .modal_question_window h2{
        text-align: center;
    }
    .modal_question_window span{
      justify-content: center;
      width: 100%;
      display: inline-flex;
    }
    .check_declared{
      background-color: #eee;
      flex-grow: 1;
    }
    .check_declared_block{
      text-align: center;
      max-width: 530px;
      padding: 24px;
      margin: 0 auto;
      color: #323b41;
    }
    .check_declared_block h3{
      font-size: calc(34px * 0.66);
      font-weight: 700;
      margin: 14px 0;
    }

    .qrcode_scanner {
      position: relative;
      display: grid;
      overflow: hidden;
      max-width: 440px;
      border-radius: 6px;
      margin: 16px auto;
      aspect-ratio: 1;
      background-color: #000;
    }

    .qrcode_scanner_wrap{
      position: absolute;
      grid-template-areas: "scanner";
      inset: 0;
    }

    .qrcode_scanner_inner{
      display: flex;
      height: 100%;
      align-items: center;
      justify-content: center;
      padding: 12px 24px;
    }

    .qrcode_scanner_enabled{
      max-width: 180px;
      color: #fff;
    }

    .qrcode_scanner_navigation{
      display: flex;
      max-width: 360px;
      margin: 28px auto;
      text-align: center;
    }
    .qrcode_scanner_navigation_item {
      position: relative;
      display: flex;
      flex-basis: 0;
      text-decoration: none;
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

    .qrcode_scanner_error{
      max-width: 280px;
      color: #eb5757;
      font-size: 75%;
    }

    .qrcode_scanner_error p{
      margin: 6px 0;
    }

    #capture{
      position: absolute;
      bottom: 10px;
      left: 50%;
      transform: translate(-50%, 0%);
    }
    .error_camera{
      display: none;
      color: #eb5757;
    }
    .error_camera_view{
      display: flex;
      flex-direction: column;
      row-gap: 10px;
      position: absolute;
      width: 100%;
      left: 50%;
      top: 50%;
      transform: translate(-50%,-50%);
    }

    .error_camera_view p{
      font-size: 12px;
    }

    .button_hidden{
      display: none;
    }
</style>
