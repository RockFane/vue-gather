<template>
  <div class="wrapper">
    <!-- 分类标题 -->
    <scroll-view
      class="category-title-wrap van-hairline--bottom"
      ref="categoryTitleWrap"
      :data="rightData"
      :scrollX="true"
    >
      <ul ref="categoryTitleList">
        <li
          class="category-title-item"
          v-for="(item, index) in rightData"
          ref="categoryTitleItem"
          :key="index"
          :class="{active: currentIndex === index}"
          @click="clickTitleItem(index)"
        >
          {{item.name}}
        </li>
      </ul>
      <!-- 下拉菜单按钮 -->
      <div class="drop-menu-btn" v-show="isShowDropMenuBtn" @click="clickDropMenuBtn">
        <icon name="up" v-if="isShowDropMenu"></icon>
        <icon name="down" v-else></icon>
      </div>
    </scroll-view>
    <!-- 下拉菜单 -->
    <div class="drop-menu-wrap van-hairline--bottom" :class="isShowDropMenu ? 'open' : ''" @click="clickDropMenuBtn">
      <ul class="drop-menu-content">
        <li
          class="drop-menu-item"
          v-for="(item, index) in rightData"
          :key="index"
          :class="{active: currentIndex === index}"
          @click.stop="clickTitleItem(index)"
        >
          {{item.name}}
        </li>
      </ul>
    </div>
    <!-- 商品列表 -->
    <scroll-view
      class="category-content-wrap"
      ref="categoryContentWrap"
      :data="rightData"
      :probeType="3"
      :listenScroll="true"
      @scroll="listenGoodsScroll"
    >
      <div>
        <div v-for="(item, index) in rightData" :key="index" ref="categoryContentGoods">
          <div class="category-content-title" ref="categoryContentTitle">
            <span>{{item.name}}</span>
          </div>
          <GoodsItem :data="item.products"></GoodsItem>
        </div>
        <div class="no-more-text">到底了, 看看别的分类吧</div>
      </div>
    </scroll-view>
    <slot></slot>
  </div>
</template>

<script>
import GoodsItem from './GoodsItem'
export default {
  components: {
    GoodsItem
  },
  props: {
    rightData: {
      type: Array
    }
  },
  data () {
    return {
      currentIndex: 0,
      isShowDropMenu: false,
      isShowDropMenuBtn: true,
      isScrollGoods: true,
      ScrollTimer: null,
      categoryContentTitleLocation: []
    }
  },
  watch: {
    rightData () {
      this.$nextTick(() => {
        this._initCategoryTitle()
        this._isShowDropMenuBtn()
        this.currentIndex = 0
        // 初始化滑动组件
        this.scrollGoods(0, 0)
        this.scrollTitle(0, 0)
        this.$refs.categoryTitleWrap.refresh()
        this.$refs.categoryContentWrap.refresh()
        // 获取滑动标题位置
        this.getCategoryContentTitleLocation()
      })
    }
  },
  methods: {
    // 获取分类子标题坐标
    getCategoryContentTitleLocation () {
      if (this.categoryContentTitleLocation) {
        this.categoryContentTitleLocation = []
      }
      const el = this.$refs.categoryContentTitle
      for (let i = 0; i < el.length; i++) {
        this.categoryContentTitleLocation.push(el[i].offsetTop)
      }
    },
    // 监听商品滚动
    listenGoodsScroll (pos) {
      if (this.isScrollGoods) {
        const el = this.$refs.categoryContentTitle
        for (let i = 0; i < el.length; i++) {
          if (-pos.y + 1 > this.categoryContentTitleLocation[i]) {
            this.currentIndex = i
          }
        }
        this.scrollTitle(this.currentIndex)
      }
    },
    // 滚动标题
    scrollTitle (index, spe = 600) {
      const titleEl = this.$refs.categoryTitleItem[index]
      this.$refs.categoryTitleWrap.scrollToElement(titleEl, spe, 0, 0)
    },
    // 滚动商品
    scrollGoods (index, spe = 600) {
      const goodsEl = this.$refs.categoryContentGoods[index]
      this.$refs.categoryContentWrap.scrollToElement(goodsEl, spe, 0, 0)
    },
    // 商品滚动事件监听开关
    changeGoodsScroll () {
      this.isScrollGoods = false
      clearTimeout(this.ScrollTimer)
      this.ScrollTimer = setTimeout(() => {
        this.isScrollGoods = true
      }, 1000)
    },
    // 点击分类标题
    clickTitleItem (index) {
      this.currentIndex = index
      this.isShowDropMenu = false
      this.scrollTitle(index)
      this.scrollGoods(index)
      this.changeGoodsScroll()
    },
    // 下拉菜单事件
    clickDropMenuBtn () {
      this.isShowDropMenu = !this.isShowDropMenu
    },
    // 是否显示下拉菜单按钮
    _isShowDropMenuBtn () {
      const categoryTitleItemLength = this.$refs.categoryTitleItem.length
      if (categoryTitleItemLength > 3) {
        this.isShowDropMenuBtn = true
      } else {
        this.isShowDropMenuBtn = false
        this._initCategoryTitle(0)
      }
    },
    // 初始化 category 滑动标题
    _initCategoryTitle (dropBtnWidth = 40) {
      /**
       * 给标题列表设置宽度, 保证可以横向滑动
       * el 标题列表
       * elWidth 标题的总宽度
       * elMargin 标题列表的Margin(单位px)
       * dropBtnWidth 下拉按钮的宽度(单位px)
       * remfontSize 根元素的字体大小(用于将标题列表的宽度转换为rem)
       * slideWidth 滑动到显示完全的宽度 = elMargin + dropBtnWidth
       * categoryTitleListWidth 标题列表的宽度 = elWidth + slideWidth
      */
      let elWidth = 0
      const el = this.$refs.categoryTitleItem
      const elMargin = 10 * el.length
      const remfontSize = parseInt(document.documentElement.style.fontSize)
      const slideWidth = (elMargin + dropBtnWidth) * remfontSize / 100
      for (let i = 0; i < el.length; i++) {
        elWidth += el[i].clientWidth
      }
      const categoryTitleListWidth = (elWidth + slideWidth) / remfontSize + 'rem'
      this.$refs.categoryTitleList.style.width = categoryTitleListWidth
    }
  }
}
</script>

<style lang="scss" scoped>
  .wrapper {
    position: relative;
    padding-top: .5rem;
    padding-left: .1rem;
  }
  .category-title-wrap {
    position: absolute;
    top: 0;
    right: 0;
    left: .1rem;
    height: .5rem;
    padding: .1rem 0;
    overflow: hidden;
    white-space: nowrap;
    .category-title-item {
      display: inline-block;
      width: .8rem;
      line-height: .3rem;
      margin-right: .1rem;
      border-radius: .02rem;
      font-size: .12rem;
      text-align: center;
      color: #5e5e5e;
      background: #F4F4F4;
      &.active {
        color: #1989FA;
        background: #E6F7FF;
      }
    }
    .drop-menu-btn {
      position: absolute;
      top: 0;
      right: 0;
      width: .4rem;
      line-height: .5rem;
      text-align: center;
      background: #fff;
      box-shadow: -.1rem 0 .1rem #ffffff;
      .icon {
        font-size: .2rem;
      }
    }
  }
  .drop-menu-wrap {
    position: absolute;
    top: .5rem;
    right: 0;
    bottom: 0;
    left: 0;
    height: 0;
    transition: all .6s;
    overflow: hidden;
    &.open {
      z-index: 2;
      height: auto;
      background: rgba(#000, .2);
      .drop-menu-content {
        transform: translateY(0);
        visibility: visible;
        opacity: 1;
      }
    }
    .drop-menu-content {
      padding: .1rem;
      background: #fff;
      transform: translateY(-50%);
      transition: all .3s;
      visibility: hidden;
      opacity: 0;
      .drop-menu-item {
        display: inline-block;
        width: .8rem;
        line-height: .3rem;
        margin-top: .1rem;
        margin-right: .1rem;
        border-radius: .02rem;
        text-align: center;
        color: #5E5E5E;
        background: #F4F4F4;
        &.active {
          color: #1989FA;
          background: #E6F7FF;
        }
        &:nth-of-type(-n + 3) {
          margin-top: 0;
        }
        &:nth-of-type(3n) {
          margin-right: 0;
        }
      }
    }
  }
  .category-content-wrap {
    position: relative;
    height: 100%;
    overflow: hidden;
    .category-content-title {
      height: .4rem;
      line-height: .4rem;
      padding-left: .1rem;
      border-left: .02rem solid #1989FA;
      color: #5e5e5e;
      background: #F7F7F7;
    }
  }
  .list {
    li {
      height: 1rem;
      background: #eee;
      &:nth-of-type(2n) {
        background: #ddd;
      }
    }
  }
  .no-more-text {
    height: .4rem;
    line-height: .4rem;
    border-top: .01rem solid #eee;
    font-size: .1rem;
    text-align: center;
    color: #999;
  }
</style>
