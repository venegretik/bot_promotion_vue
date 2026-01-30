<template>
    <div class="webview_navigation__main">
      <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
    </div>
    <section class="profile_section">
      <div class="container">
        <div class="history">
          <h3 class="title_middle">История участия</h3>
          <div class="block">
            <div class="history_block">
                <EmptyList v-if="!participationList.length"/>
                <ParticipationList v-else/>
            </div>
          </div>
        </div>
      </div>
    </section>
</template>

<script>
  import EmptyList from '@/components/EmptyList.vue';
  import ParticipationList from "@/components/ParticipationList.vue";
  import {mapActions, mapState} from "vuex";
  export default {
    components: {ParticipationList, EmptyList},
    data() {
      return {
        activeModal: false
      }
    },
    methods:{
      ...mapActions({
        getParticipationList: "participationInfo/getParticipationList"
      })
    },
    computed:{
      ...mapState({
        participationList: state => state.participationInfo.participationList,
      }),
    },
    component:{
      EmptyList
    },
    mounted() {
      this.getParticipationList()
    }
  }
</script>

<style scoped>
  .history_block{
    max-height: 620px;
    padding: 0 18px;
    overflow-y: auto;
  }

</style>
