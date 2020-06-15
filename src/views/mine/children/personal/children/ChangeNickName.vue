<template>
  <div class="fixed-wrap change-nick-name">
    <base-header title="修改昵称" right-text="完成" @click-right="clickRight" :fixed="true">
      <div class="left-text" slot="left">取消</div>
    </base-header>
    <div class="nike-name">
      <van-field v-model="nikeName" placeholder="请输入昵称" maxlength="10" clearable show-word-limit />
    </div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
export default {
  data () {
    return {
      nikeName: ''
    }
  },
  methods: {
    ...mapMutations('user', ['CHANGE_USER_NIKENAME']),
    clickRight () {
      if (this.nikeName.length < 2) {
        this.$toast('请输入2-10个字符哦')
      } else {
        this.CHANGE_USER_NIKENAME({
          nikeName: this.nikeName
        })
        this.$toast('修改成功')
        this.$router.go(-1)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .change-nick-name {
    padding: .6rem .1rem 0;
  }
  .left-text {
    font-size: .14rem;
  }
  .nike-name {
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
  }
</style>
