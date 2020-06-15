<template>
  <div class="fixed-wrap">
    <base-header title="编辑地址" right-text="删除" @click-right="clickDelete"></base-header>
    <address-edit :address-info="addressInfo" @save="clickSave"></address-edit>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import AddressEdit from '../components/addressEdit/AddressEdit'
export default {
  components: {
    AddressEdit
  },
  data () {
    return {
      addressInfo: {}
    }
  },
  mounted () {
    this.addressInfo = this.$route.params
  },
  methods: {
    ...mapMutations('user', [
      'EDIT_SHIPPING_ADDRESS',
      'DELETE_SHIPPING_ADDRESS',
      'DEFAULT_SHIPPING_ADDRESS'
    ]),
    // 保存修改
    clickSave (res) {
      if (res.isDefault) {
        this.DEFAULT_SHIPPING_ADDRESS({
          id: res.id
        })
      }
      this.EDIT_SHIPPING_ADDRESS({
        content: res
      })
      this.$router.go(-1)
    },
    // 删除地址
    clickDelete () {
      const self = this
      this.$dialog.confirm({
        title: '提示',
        message: '确定删除该地址?'
      }).then(() => {
        this.DELETE_SHIPPING_ADDRESS({
          id: self.addressInfo.id
        })
        this.$router.go(-1)
      }).catch(() => {
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .address-edit {
    margin-top: .1rem;
  }
</style>
