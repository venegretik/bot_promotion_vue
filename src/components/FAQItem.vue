<template>
  <div class="faq_item" @click="switchModal">
    <div class="faq_item_question"><b>{{itemCheck.title_question}}</b><img :class="[faq_content_show ? 'active_arrow' : '']" src="@/assets/icons/arrow_faq.svg" alt=""/></div>
    <div class="faq_item_text" v-if="faq_content_show"><p>{{itemCheck.text_question}}</p></div>
  </div>
</template>

<script>
  export default {
    props:{
      itemCheck:{
        title_question: String,
        text_question: String
      }
    },
      data(){
        return{
          faq_content_show: false
        }
      },
    methods:{
        switchModal(){
          this.faq_content_show = !this.faq_content_show
        }
    }
  }
</script>

<style>
.faq_item{
  width: 100%;
  padding: 10px 20px;
  border: 1px solid;
  border-radius: 8px;
  margin-bottom: 20px;
}

.faq_item_question{
  display: flex;
  justify-content: space-between;
}

.faq_item_question img{
  width: 30px;
  transform: rotate(90deg);
}

.faq_item_text{
  margin-top: 20px;
}

.active_arrow{
  transform: rotate(-90deg)!important;
}
</style>
