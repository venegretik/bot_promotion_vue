<template>
  <div :class="[activeModal ? 'active_modal' : '', 'modal_background_container']">
    <div class="modal_question_full">
      <div class="modal_question_window">
        <button class="modal_close" type="button" @click="modalOpen">
          <span class="i-svg i-name-close"><svg width="14" height="14" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" name="close"><path d="M.778 16.334L16.334.778m0 15.556L.778.778" stroke="currentColor" stroke-width="2"></path></svg></span>
        </button>
        <slot>

        </slot>
      </div>
    </div>
  </div>
</template>

<script>

import {defineComponent} from "vue";

export default defineComponent({
    props:{
      activeModal:{
        type: Boolean,
        required: true
      }
    },
  methods: {
    modalOpen(){
      this.$emit("switchModal", this.activeModal);
    }
  }
})
</script>

<style scoped>

.modal_background_container{
  position: fixed;
  z-index: -1;
  overflow: auto;
  padding: 20px 0;
  opacity: 0;
  background-color: hsla(0, 0%, 9%, .9);
  inset: 0;
}

.active_modal{
  z-index: 1;
  opacity: 1;
}

.modal_question_full{
  display: flex;
  min-height: 100%;
  align-items: center;
  justify-content: center;
  padding: 12px 8px;
  direction: ltr;
  outline: none;
}

.modal_question_window{
  position: relative;
  width: 100%;
  max-width: 500px;
  min-height: 120px;
  flex: 1 1;
  border-radius: 6px;
  margin: auto;
  background-color: #ffffff;
  pointer-events: all;
}

.modal_close{
  position: absolute;
  z-index: 1;
  background: #fff;
  top: -1px;
  right: 0;
  padding: 12px 10px;
  color: #a9acb5;
  cursor: pointer;
  transition: opacity .14s;
}

.form_main {
  position: relative;
  max-width: 640px;
  margin: 16px auto;
}

.modal_question_window .title_middle {
  text-align: center;
}

</style>
