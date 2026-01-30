<template>
  <div class="webview_navigation__main">
    <router-link class="webview_navigation__link" to="/"><span>Назад</span></router-link>
  </div>
  <section class="section block_winners_section">
    <div class="-is--inview-true inner">
      <div class="container">
          <div class="block_winners_main">
              <h2 class="title_middle">Победители</h2>
              <div class="block_winners_filter">
                  <form>
                    <div class="form_group">
                        <div class="form_field">
                          <select id="contest_id" name="contest[id]" @change="setIdContest" class="form_input">
                            <option v-for="item in contestList" :value="item._id">{{ item.title }}</option>
                          </select>
                          <div class="form_field-addonAfter">
                            <label for="contest[id]">
                              <span class="i-svg i-name-arrow">
                                <svg width="14" height="9" viewBox="0 0 14 9" fill="none" xmlns="http://www.w3.org/2000/svg" name="arrow">
                                  <path d="M1 1L7 7L13 1" stroke="currentColor" stroke-width="2"></path>
                                </svg>
                              </span>
                            </label>
                          </div>
                        </div>
                    </div>
                    <div class="form_group">
                        <div class="form_field">
                          <input id="contest_search" name="contest[search]" type="text" placeholder="Поиск по телефону" aria-label="Поиск по телефону" class="form_input" value="">
                          <div class="form_field-addonAfter">
                            <label for="contest[search]">
                              <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.7426 12.2426C14.0858 9.89949 14.0858 6.10051 11.7426 3.75736C9.39949 1.41421 5.60051 1.41421 3.25736 3.75736C0.914213 6.10051 0.914213 9.89949 3.25736 12.2426C5.60051 14.5858 9.39949 14.5858 11.7426 12.2426ZM11.7426 12.2426L15.2782 15.7782" stroke="currentColor" stroke-width="3"></path></svg>
                            </label>
                          </div>
                        </div>
                    </div>
                  </form>
              </div>
              <div class="block_winners_list">
                  <div class="block_winners_table">
                    <div class="block_winners_body">
                      <div class="block_winners_row" v-for="item in contestWinnerList">
                        <div class="block_winners_col">01.10.2024</div>
                        <div class="block_winners_col block_winners_name">{{ item.winner_fio }}</div>
                        <div class="block_winners_col">{{ item.telephone }}</div>
                        <div class="block_winners_col">Розыгрыш фирменного мерча IGNITE</div>
                      </div>
                    </div>
                  </div>
              </div>
          </div>
      </div>
    </div>
  </section>
</template>

<script>
import {mapActions, mapMutations, mapState} from "vuex";
  export default {
    data(){
      return{
      }
    },
    methods:{
      ...mapActions({
          GetContestList:'contestInfo/GetContestList',
          GetContestWinnerList:'contestInfo/GetContestWinnerList'
      }),
      ...mapMutations({
          setIdContest: 'contestInfo/setIdContest'
      })
    },
    computed:{
      ...mapState({
        contestList: state => state.contestInfo.contestList,
        contestWinnerList: state => state.contestInfo.contestWinnerList,
        id_contest: state => state.contestInfo.id_contest
      })
    },
    mounted() {
          this.GetContestList()
    },
    watch:{
      id_contest:function (){
        this.GetContestWinnerList()
        console.log(this.id_contest)
      }
    }
  }
</script>

<style scoped>
.block_winners_section {
  padding-top: 60px;
  padding-bottom: 60px;
  text-align: left;
}
.section{
  position: relative;
  z-index: 1;
  overflow: hidden;
  flex-grow: 1;
}

.block_winners_main{
  text-align: center;
}
.container {
  max-width: 1440px;
  margin: 0 auto;
  padding-inline: 18px;
}

.block_winners_filter {
  margin: 32px auto;
}

.block_winners_list {
  margin: 32px 0;
  font-size: calc(14px * .88);
}

.block_winners_table{
  position: relative;
  display: block;
  text-align: start;
  font-size: 14px;
}

.block_winners_row {
  position: relative;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #eee;
}

.block_winners_col {
  position: relative;
  flex-basis: 100%;
  flex-grow: 1;
  padding: 6px;
}

.block_winners_name{
  font-size: 24px;
}
</style>
