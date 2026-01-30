<template>
    <div class="webview_navigation__main">
      <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
    </div>
    <section class="profile_section">
      <div class="container">
        <div class="check_list_full">
          <h3 class="title_middle" v-if="!checkList.length">Мои чеки</h3>
          <h3 class="title_middle" v-else>История чеков: {{ checkList.length }}</h3>
          <div class="block">
            <div class="history_block">
              <EmptyList v-if="!checkList.length"/>
              <CheckList v-else/>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
import EmptyList from '@/components/EmptyList.vue';
import CheckList from "@/components/CheckList.vue";
import {mapActions, mapMutations, mapState} from "vuex";
export default {
  components: {CheckList, EmptyList},
  data() {
    return {
      activeModal: false,
    }
  },
  methods:{
    ...mapMutations({
      checkFilterFunc: "checkInfo/checkFilterFunc"
    }),
    ...mapActions({
      GetCheckList: 'checkInfo/GetCheckList'
    })
  },
  computed:{
    ...mapState({
      checkList: state => state.checkInfo.checkList,
      checkFilterList: state => state.checkInfo.checkFilterList,
    }),
  },
  component:{
    EmptyList
  },
  mounted() {
    this.GetCheckList();
  }
}
</script>

<style scoped>
.check_list_full{
  padding: 0 18px;
}
.title_middle{
  margin: 14px 0;
  font-weight: 700;
  font-size: calc(32px * 0.66);
}
</style>
