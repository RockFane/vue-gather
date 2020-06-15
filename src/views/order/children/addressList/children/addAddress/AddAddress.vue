<template>
  <div class="fixed-wrap">
    <base-header title="添加地址"></base-header>
    <address-edit @save="clickSave"></address-edit>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import AddressEdit from '../components/addressEdit/AddressEdit'
export default {
  components: {
    AddressEdit
  },
  methods: {
    ...mapMutations('user', ['ADD_SHIPPING_ADDRESS', 'DEFAULT_SHIPPING_ADDRESS']),
    clickSave (res) {
      const randomId = this.createAddressId() // 给地址添加一个随机不重复的 Id
      res.id = randomId
      this.ADD_SHIPPING_ADDRESS({
        content: res
      })
      if (res.isDefault) {
        this.DEFAULT_SHIPPING_ADDRESS({
          id: randomId
        })
      }
      this.$router.go(-1)
    },
    // 生成随机 id
    createAddressId () {
      let lastUuid = 0
      return new Date().getTime() + (lastUuid++ % 666)
    }
  }
}
</script>

<style lang="scss" scoped>
  .address-edit {
    margin-top: .1rem;
  }
</style>
