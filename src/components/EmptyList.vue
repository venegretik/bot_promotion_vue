<template>
  <div class="empty_block">
      <b>Нет активностей</b>
      <p>У вас пока нет выполненных активностей для отображения</p>
  </div>
</template>

<script>
  export default {

  }
</script>

<style>
  .empty_block{
    display: flex;
    font-size: 14px;
    flex-direction: column;
    align-items: center;
    text-align: center;
    max-width: 480px;
    padding: 24px;
    margin: 24px auto;
  }
  .empty_block b{
    font-size: 14px;
    margin: 6px auto;
  }
  .empty_block p{
    color: #a9acb5;
    font-size: 80%;
  }
</style>
