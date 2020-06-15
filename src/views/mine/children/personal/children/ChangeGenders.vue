<template>
  <div class="fixed-wrap change-genders">
    <base-header title="性别" :fixed="true"></base-header>
    <div class="genders">
      <van-radio-group v-model="userInfo.sex">
        <van-cell-group @click="clickGenders(radio)">
          <van-cell title="男" clickable @click="radio = '1'">
            <van-radio slot="right-icon" name="1" />
          </van-cell>
          <van-cell title="女" clickable @click="radio = '2'">
            <van-radio slot="right-icon" name="2" />
          </van-cell>
        </van-cell-group>
      </van-radio-group>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations, mapGetters } from 'vuex'
export default {
  computed: {
    ...mapState('user', ['userInfo']),
    ...mapGetters('user', {
      userSex: 'USER_SEX'
    })
  },
  methods: {
    ...mapMutations('user', ['CHANGE_USER_SEX']),
    // 修改性别
    clickGenders (sex) {
      this.CHANGE_USER_SEX({
        sex: sex
      })
      this.genders = false
      this.$toast('修改成功')
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="scss" scoped>
  .change-genders {
    padding: .6rem .1rem 0;
  }
  .genders {
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
  }
</style>
