<template>
  <div class="header-wrap" :class="{fixed: fixed}">
    <div class="left" @click="clickLeft">
      <slot name="left">
        <icon class="left-icon" name="back" v-if="goBack"></icon>
      </slot>
    </div>
    <div class="title van-ellipsis">
      <slot name="title">
        <div class="title-text" v-if="title">{{title}}</div>
      </slot>
    </div>
    <div class="right" @click="clickRight">
      <slot name="right">
        <div class="right-text" v-if="rightText">{{rightText}}</div>
      </slot>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    /**
      * goBack: 是否显示返回按钮
      */
    goBack: {
      type: Boolean,
      default: true
    },
    /**
      * title: 标题
      */
    title: {
      type: String,
      default: ''
    },
    /**
      * rightText: 右侧文案
      */
    rightText: {
      type: String,
      default: ''
    },
    /**
     * fixed: 是否固定在顶部
    */
    fixed: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    clickLeft () {
      this.$router.go(-1)
    },
    clickRight () {
      this.$emit('click-right')
    }
  }
}
</script>

<style lang="scss" scoped>
  .header-wrap {
    position: relative;
    height: .5rem;
    line-height: .5rem;
    background: #fff;
    &.fixed {
      position: fixed;
      top: 0;
      right: 0;
      left: 0;
      z-index: 3;
      // box-shadow: -0.05rem -0 0.2rem rgba(0, 0, 0, 0.12);
    }
    .left {
      position: absolute;
      bottom: 0;
      left: .1rem;
      .left-icon {
        font-size: .16rem;
      }
    }
    .title {
      max-width: 60%;
      margin: 0 auto;
      .title-text {
        font-size: .18rem;
        text-align: center;
      }
    }
    .right {
      position: absolute;
      bottom: 0;
      right: .1rem;
      .right-text {
        font-size: .14rem;
        color: #1989FA;
      }
    }
  }
</style>
