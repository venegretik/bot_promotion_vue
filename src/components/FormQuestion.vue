<template>
  <form class="form_main" action="/">
    <h2 class="title_middle">Ваш вопрос</h2>
    <fieldset class="form_fieldset">
      <div class="form_group">
        <label @click="hideModal" class="form_label" for="feedback_additional_data_name">Имя</label>
        <div class="form_field">
          <input name="feedback[name]" type="text" required="" label="Имя" placeholder="Имя" class="form_input" v-model="formQuestion.name">
        </div>
      </div>
      <div class="form_group">
        <label @click="hideModal" class="form_label" for="feedback_additional_data_email">Телефон</label>
        <div class="form_field">
          <input name="feedback[telephone]" type="text" required="" label="Телефон" placeholder="Телефон" class="form_input" v-model="formQuestion.telephone">
        </div>
      </div>
      <div class="form_group">
        <label @click="hideModal" class="form_label" for="feedback_additional_data_email">Email</label>
        <div class="form_field">
          <input name="feedback[email]" type="text" required="" label="Email" placeholder="Email" class="form_input" v-model="formQuestion.email">
        </div>
      </div>
      <div class="form_group">
        <label @click="hideModal" class="form_label" for="feedback_additional_data_title_quetion">Тема</label>
        <div class="form_field">
          <input name="feedback[title_question]" type="text" required="" label="Тема вопроса" placeholder="Тема вопроса" class="form_input" value="" v-model="formQuestion.title_question">
        </div>
      </div>
      <div class="form_group">
        <label @click="hideModal" class="form_label" for="feedback_additional_data_first_name">Вопрос</label>
        <div class="form_field">
          <textarea id="feedback_additional_data_feedback_message" name="feedback[feedback_message]" type="textarea" required="" label="Опишите ваш вопрос как можно подробнее" placeholder="Опишите ваш вопрос как можно подробнее" aria-label="Опишите ваш вопрос как можно подробнее" class="form_input"  v-model="formQuestion.feedback_message"></textarea>
        </div>
      </div>
      <div class="form_group">
        <div class="form__field">
          <label for="profile_legalentity_name" class="form_label checkbox_main">
            <input name="profile[terms_of_service]" type="checkbox" class="checkbox_box" checked/>
            <span class="checkbox_box checkbox_background"></span>
            <span class="checkbox_box checkbox_icon"></span>
            <span class="checkbox_label"><p>Я принимаю <a href="">Правила участия в мотивационной программе</a></p></span>
          </label>
        </div>
      </div>
      <div class="form_field">
        <button class="btn btn--default -s--size-default -s--compact-large" title="Сохранить" type="button" @click="createQuestion">Отправить</button>
      </div>
    </fieldset>
  </form>
</template>

<script>
import '@/assets/forms.css';
import {mapActions, mapState} from "vuex";
export default {
  computed:{
    ...mapState({
      formQuestion: state => state.userInfo.formQuestion
    })
  },
  methods:{
    ...mapActions({
      createQuestion: 'userInfo/createQuestion'
    }),
    hideModal(){
      document.activeElement.blur()
    }
  }
}
</script>

<style>
.form_main .form_group{
  margin-bottom: 30px;
}
</style>
