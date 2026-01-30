<template>
    <div class="webview_navigation__main">
      <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
    </div>
    <section class="profile_section">
      <div class="container">
        <div class="profile">
          <h3>Персональные данные</h3>
          <div class="block">
            <form class="profile_settings__form" @submit.prevent>
              <fieldset class="form_fieldset">
                <b style="margin-bottom: 20px;display: inline-flex;">Бонусов на аккаунте - {{userInformation.bonus_count}}</b>
                <div class="form_group">
                  <label for="profile_name" class="form_label">Имя</label>
                  <div class="form__field">
                    <input name="profile[name]" placeholder="Имя" class="form_input" v-model="userInformation.name"/>
                  </div>
                </div>
                <div class="form_group">
                  <label for="profile_lastname" class="form_label">Фамилия</label>
                  <div class="form__field">
                    <input name="profile[lastname]" placeholder="Фамилия" class="form_input" v-model="userInformation.lastname" />
                  </div>
                </div>
                <div class="form_group">
                  <label for="profile_surname" class="form_label">Отчество</label>
                  <div class="form__field">
                    <input name="profile[surname]" placeholder="Отчество" class="form_input" v-model="userInformation.surname" />
                  </div>
                </div>
                <div class="form_group">
                  <label for="profile_telephone" class="form_label">Номер телефона</label>
                  <div class="form__field">
                    <input name="profile[telephone]" placeholder="Номер телефона" class="form_input" v-model="userInformation.telephone" />
                  </div>
                </div>
                <div class="form_group">
                  <label for="profile_email" class="form_label">Email</label>
                  <div class="form__field">
                    <input name="profile[email]" placeholder="Email" class="form_input" v-model="userInformation.email" />
                  </div>
                </div>
                <div class="form_group">
                  <label for="profile_magazin_name" class="form_label">Название магазина на вывеске</label>
                  <div class="form__field">
                    <input name="profile[magazin_name]" placeholder="Название магазина" class="form_input" v-model="userInformation.name_shop" />
                  </div>
                </div>
                <div class="form_group">
                  <label for="profile_magazin_inn" class="form_label">ИНН торговой точки</label>
                  <div class="form__field">
                    <input name="profile[magazin_inn]" placeholder="ИНН торговой точки" class="form_input" v-model="userInformation.INN_shop" />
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
                <div class="error_list">
                  <p v-for="(value, item) in errorMessage" class="error_item">{{ value}} </p>
                </div>
                <hr>
                <div class="form__helper-note">
                  <p>Проверьте правильность введенных данных, чтобы мы могли связаться с вами для вручения вознаграждения.</p>
                </div>
                <div class="form_field">
                  <button class="btn btn--default -s--size-default -s--compact-large" title="Сохранить" type="button" @click="SetUserInfo">Сохранить</button>
                </div>
              </fieldset>
            </form>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
import {mapActions, mapState} from "vuex";

export default {
  methods:{
    ...mapActions({
      SetUserInfo: 'userInfo/SetUserInfo'
    })
  },
  computed:{
    ...mapState({
      userInformation: state => state.userInfo.userInformation,
      errorMessage: state => state.userInfo.errorMessage
    })
  }
}
</script>

<style scoped>
.error_list{
  display: flex;
  flex-direction: column;
}
.error_item{
  font-size: 14px;
  color: #eb5757;
}

input.checkbox_box {
  margin: 0;
  opacity: .01;
}

.checkbox_main {
  position: relative;
  display: block;
  width: 100%;
  margin: 0;
  text-align: start;
}

.checkbox_main {
  font-size: 70%;
}

.checkbox_box {
  position: absolute;
  top: 0;
  left: 0;
  display: block;
  width: 22px;
  height: 22px;
  margin: 0;
  cursor: pointer;
}

.checkbox_background {
  border: 1px solid #a9acb5;
  border-radius: 6px;
  background-color: #fff;
}

input.checkbox_box:checked+.checkbox_background+.checkbox_icon {
  top: 5px;
  left: 4px;
  width: 14px;
  height: 8px;
  border-bottom: 2px solid #323b41;
  border-left: 2px solid #323b41;
  transform: rotate(-45deg);
}

.checkbox_label {
  display: block;
  padding: 2px 0 0 34px;
  cursor: pointer;
  text-align: start;
}

.checkbox_label p {
  margin: 0 0 6px;
}
</style>
