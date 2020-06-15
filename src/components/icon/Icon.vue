<template>
  <i class="icon" :class="iconName"></i>
</template>

<script>
import '@/icons/iconfont/iconfont.css'
export default {
  props: {
    /**
      * name: 图标的名称
      */
    name: {
      type: String
    }
  },
  computed: {
    iconName () {
      return 'icon-' + this.name
    }
  }
}
</script>

<style lang="scss" scoped>
  .icon {
    display: block;
    font-size: inherit;
  }
</style>
