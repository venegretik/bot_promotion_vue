<template>
    <div class="webview_navigation__main">
      <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
    </div>
    <section class="profile_section">
      <div class="container">
        <div class="orders">
          <h3 class="title_middle">Оформить выплату</h3>
          <div class="block">
              <FormPurcase />
          </div>
        </div>
      </div>
    </section>
</template>

<script>
  import EmptyList from "@/components/EmptyList.vue";
  import FormPurcase from "@/components/FormPurcase.vue";

  export default {
    components: {FormPurcase, EmptyList}

  }
</script>

<style scoped>

</style>
