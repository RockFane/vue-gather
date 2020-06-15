<template>
  <scroll-view :data="leftData" ref="scrollView">
    <ul class="leftbar">
      <li
        class="item van-hairline--bottom"
        v-for="(item, index) in leftData"
        ref="menuList"
        :key="index"
        :class="{'active': currentIndex === index}"
        @click="clickItem(index, item.id)"
      >
        <span>{{item.name}}</span>
      </li>
    </ul>
  </scroll-view>
</template>

<script>
export default {
  props: {
    leftData: {
      type: Array
    },
    currentIndex: {
      type: Number
    }
  },
  watch: {
    currentIndex (val) {
      setTimeout(() => {
        const el = this.$refs.menuList[val]
        this.$refs.scrollView.scrollToElement(el, 300)
      }, 300)
    }
  },
  methods: {
    clickItem (index, cateId) {
      this.$emit('left-active', {
        currentIndex: index,
        cateId: cateId
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .leftbar {
    .item {
      position: relative;
      height: .5rem;
      line-height: .5rem;
      padding-left: .15rem;
      color: #333;
      &:last-of-type {
        &::after {
          display: none;
        }
      }
      &.active {
        background: #fff;
        span {
          color: #1989FA;
          &::before {
            width: .3rem;
            opacity: 1;
          }
        }
      }
      span {
        position: relative;
        &::before {
          content: '';
          position: absolute;
          left: 0;
          bottom: -.05rem;
          width: 0;
          height: .02rem;
          border-radius: .01rem;
          background: #1989FA;
          opacity: 0;
          transition: all .3s;
        }
      }
    }
  }
</style>
