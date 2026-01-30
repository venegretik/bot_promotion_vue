<template>
  <div class="modal_window">
    <div class="modal_body">
      <h2>Кассовый чек</h2>
      <hr>
      <div class="description_main">
        <ul class="description_list">
          <li class="description_item"><span class="description_item_label">Сумма чека</span><span class="description_item_value">{{ modalData.check_summ }}</span></li>
          <li class="description_item"><span class="description_item_label">Статус</span><span class="description_item_value">{{ modalData.status }}</span></li>
          <li class="description_item"><span class="description_item_label">Загружен</span><span class="description_item_value">28.01.2025 13:15</span>
          </li>
        </ul>
      </div>
      <hr>
      <button class="btn btn--default -s--size-small -s--compact-large" title="Закрыть" style="--font-weight: 400;" @click="modalOpen">Закрыть</button>
    </div>
  </div>
</template>

<script>
  export default {
    props:{
      activeModal:{
        type: Boolean,
        required: true
      },
      modalData:{
        type: Object,
        required: true
      }
    },
    methods: {
      modalOpen(){
        this.$emit("switchModal", this.activeModal);
      }
    }
  }
</script>

<style scoped>
    .modal_window{
      position: relative;
      width: 100%;
      padding: 32px 32px 16px;
      max-width: 500px;
      min-height: 120px;
      flex: 1 1;
      border-radius: 6px;
      margin: auto;
      background-color: #fff;
      pointer-events: all;
    }
    .modal_body{
      position: relative;
      margin: 24px 0;
      font-size: 16px;
      text-align: center;
    }
    .description_main {
      max-width: 420px;
    }
    .description_item {
      padding: 0;
      margin: 6px 0;
      text-align: start;
    }
    .description_list {
      padding: 0;
      margin: 32px auto;
      font-size: calc(14px * .8);
      list-style: none;
    }
    .description_item_label {
      display: inline-block;
      min-width: 220px;
      color: #a9acb5;
      -webkit-padding-end: 20px;
      padding-inline-end: 20px;
    }
    .description_item_value {
      display: inline-block;
      min-width: 120px;
    }
    .modal_window hr {
      margin-inline: -32px;
    }
</style>
