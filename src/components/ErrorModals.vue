<template>
  <div class="error_modal">
      <h2>Ошибка</h2>
      <p>Перезайдите в приложение через telegram</p>
  </div>
</template>

<script>
export default {
  data(){

  }
}
</script>

<style>
  .error_modal{
    padding: 15px;
    display: flex;
    height: 100%;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
  }

  .error_modal h2{
    color: #eb5757;
  }

  .error_modal p{
    margin-top: 10px;
  }
</style>
