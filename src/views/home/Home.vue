<template>
  <div class="home">
    <home-header @header-top="getHeaderTop"></home-header>
    <home-carousel :slide-list="slideList"></home-carousel>
    <home-categories class="container" :categories="categories"></home-categories>
    <home-capsule :capsule="capsule"></home-capsule>
    <home-flash class="container" :flash="flash"></home-flash>
    <home-special-zone :special="special"></home-special-zone>
    <home-tab-goods :tab="tab" :tab-list="tabList" :header-top="HeaderTop"></home-tab-goods>
    <Loading :show="isShow"></Loading>
  </div>
</template>

<script>
import HomeHeader from './components/header/Header'
import HomeCarousel from './components/carousel/Carousel'
import HomeCategories from './components/categories/Categories'
import HomeCapsule from './components/capsule/Capsule'
import HomeFlash from './components/flash/Flash'
import HomeSpecialZone from './components/specialZone/SpecialZone'
import HomeTabGoods from './components/tabGoods/TabGoods'

import Loading from '@/components/loading/Loading'
import { getHomeData } from '@/api'
export default {
  components: {
    HomeHeader,
    HomeCarousel,
    HomeCategories,
    HomeCapsule,
    HomeFlash,
    HomeSpecialZone,
    HomeTabGoods,
    Loading
  },
  data () {
    return {
      HeaderTop: 0, // 搜索栏高度
      slideList: [], // 轮播数据
      categories: [], // 分类数据
      capsule: {}, // 胶囊数据
      flash: {}, // 限时抢购
      special: [], // 特色专区
      tab: [], // tab标题
      tabList: [], // tab商品数据
      isShow: true
    }
  },
  created () {
    this._initData()
  },
  methods: {
    getHeaderTop (res) {
      this.HeaderTop = res
    },
    async _initData () {
      const response = await getHomeData()
      if (response.success) {
        const data = response.data
        this.slideList = data.slides.icon_list
        this.categories = data.categories.icon_list
        this.capsule = data.capsule
        this.flash = data.flash
        this.special = data.special.icon_list
        this.tab = data.tab
        this.tabList = data.tabList
        this.isShow = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .home {
    position: relative;
    padding-bottom: .5rem;
    background: #f5f5f5;
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 1.5rem;
      background: #1989FA;
    }
    .container {
      width: 3.55rem;
      margin: .1rem auto 0;
      padding: .1rem 0;
      border-radius: .05rem;
      background: #fff;
      overflow: hidden;
    }
  }
</style>
