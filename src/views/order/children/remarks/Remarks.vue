<template>
  <div class="fixed-wrap">
    <base-header title="填写备注" right-text="完成" @click-right="clickSave"></base-header>
    <div class="remarks">
      <van-field
        v-model="message"
        rows="2"
        autosize
        type="textarea"
        placeholder="请填写备注"
      />
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
export default {
  data () {
    return {
      message: ''
    }
  },
  computed: {
    ...mapState('user', ['orderRemarks'])
  },
  mounted () {
    this.message = this.orderRemarks
  },
  methods: {
    ...mapMutations('user', ['ADD_ORDER_REMARKS']),
    clickSave () {
      if (this.message) {
        this.ADD_ORDER_REMARKS({
          values: this.message
        })
        this.$router.go(-1)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .remarks {
    width: 3.55rem;
    margin: .1rem auto 0;
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
  }
</style>
