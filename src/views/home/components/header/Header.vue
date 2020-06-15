<template>
  <div class="home-header">
    <div class="topbar-wrap" ref="topbarWrap">
      <div class="location" @click="gotoPage('map')">
        <icon class="icon" name="location"></icon>
        <div class="text van-ellipsis">{{userAddress.name || location.name || '请选择位置'}}</div>
      </div>
      <div class="share" @click="gotoPage('share')">
        <icon name="share"></icon>
      </div>
    </div>
    <div class="search-wrap" ref="searchWrap" :style="style" :class="fixed ? 'fixed' : ''">
      <div class="search" @click="gotoPage('search')">
        <icon class="icon" name="search" />
        <span class="text">搜索内容</span>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import { getLocalStorage } from '@/utils/storage'
export default {
  data () {
    return {
      style: {},
      fixed: false,
      location: getLocalStorage('USER_ADDRESS') || ''
    }
  },
  computed: {
    ...mapState('user', ['userAddress'])
  },
  mounted () {
    window.addEventListener('scroll', this.handleScroll)
    this.$emit('header-top', this.$refs.searchWrap.getBoundingClientRect().height)
  },
  beforeDestroy () {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll () {
      // 页面滚动的值兼容问题
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
      const topbarWrapOffsetTop = this.$refs.topbarWrap.getBoundingClientRect().height
      // 头部渐变背景
      if (scrollTop > topbarWrapOffsetTop) {
        let opacity = scrollTop / 90
        opacity = opacity > 1 ? 1 : opacity
        this.style = {
          background: `rgba(255, 255, 255, ${opacity})`
        }
        this.fixed = true
      } else {
        this.style = {}
        this.fixed = false
      }
    },
    gotoPage (name) {
      if (name === 'map') {
        this.$router.push({
          path: '/dashboard/map'
        })
      } else {
        this.$toast(name)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .home-header {
    position: relative;
    padding-bottom: .5rem;
    .icon {
      display: inline-block;
      font-size: .2rem;
    }
    .text {
      margin-left: .05rem;
    }
  }
  .topbar-wrap {
    display: flex;
    justify-content: space-between;
    padding: .1rem .1rem 0;
  }
  .location {
    display: flex;
    flex: 1;
    max-width: 3rem;
    height: .2rem;
    line-height: .2rem;
    border-radius: .3rem;
    color: #fff;
  }
  .share {
    width: .2rem;
    height: .2rem;
    line-height: .2rem;
    i {
      display: block;
      font-size: .2rem;
      color: #fff;
    }
  }
  .search-wrap {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    padding: .1rem;
    &.fixed {
      position: fixed;
      top: 0;
      bottom: auto;
      z-index: 99;
      .search {
        background: #F2F2F2;
      }
    }
  }
  .search {
    display: flex;
    justify-content: center;
    width: 100%;
    height: .3rem;
    line-height: .3rem;
    border: none;
    border-radius: .15rem;
    font-size: .12rem;
    text-align: center;
    color: #666;
    background: #fff;
    transition: background 1s;
    .icon {
      font-size: .14rem;
    }
  }
</style>
