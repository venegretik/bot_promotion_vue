<template>
  <div class="webview_navigation__main">
    <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
  </div>
  <section class="faq_section">
    <div class="container">
      <h2>Вопросы и ответы</h2>
      <div class="faq_list">
        <FAQItem v-for="itemChek in faqInfo" :item-check="itemChek"/>
      </div>
    </div>
  </section>
</template>

<script>
  import FAQItem from "@/components/FAQItem.vue";
  import {mapState} from "vuex";
  import {allInfo} from "@/store/allInfo";

  export default {
    components: {FAQItem},
    computed:{
        ...mapState({
          faqInfo:state => state.allInfo.faqInfo
      }),
    },
  }
</script>

<style>
.faq_section h2{
  text-align: center;
  margin-bottom: 50px;
}

.faq_list{
  flex-direction: column;
  row-gap: 15px;
}

</style>
