<template>
  <div class="category">
    <base-header
      class="header"
      title="分类"
      :go-back="false"
      @click-right="search"
    >
      <icon name="search" slot="right"></icon>
    </base-header>
    <div class="content">
      <left-content
        class="left"
        :left-data="leftData"
        :current-index="currentIndex"
        @left-active="clickLeft"
      ></left-content>
      <right-content
        class="right"
        ref="rightContent"
        :right-data="rightData"
      >
        <Loading class="loading" :show="isShowRightLoading"></Loading>
      </right-content>
    </div>
    <Loading :show="isShowLoading"></Loading>
  </div>
</template>

<script>
import LeftContent from './components/leftContent/LeftContent'
import RightContent from './components/rightContent/RightContent'
import { getCategoryData, getCategoryDetailData } from '@/api'
export default {
  components: {
    LeftContent,
    RightContent
  },
  data () {
    return {
      isShowLoading: true,
      isShowRightLoading: false,
      currentIndex: 0,
      leftData: [],
      rightData: []
    }
  },
  created () {
    this._initData()
  },
  activated () {
    this.$nextTick(() => {
      if (this.$route.params.currentIndex > -1) {
        this.clickLeft(this.$route.params)
      }
    })
  },
  methods: {
    search () {
      this.$toast('搜索内容')
    },
    async _initData () {
      // 左侧Tab数据
      const leftData = await getCategoryData()
      this.leftData = leftData.data.cate
      // 右侧Tab数据
      const RightData = await getCategoryDetailData(this.leftData[0].id)
      this.rightData = RightData.data.cate
      // 关闭Loading
      this.isShowLoading = false
    },
    async clickLeft (params) {
      this.currentIndex = params.currentIndex
      this.isShowRightLoading = true
      // 分类前10使用抓取的数据, 大于10使用随机Mock数据
      let RightData
      if (params.currentIndex < 10) {
        RightData = await getCategoryDetailData(params.cateId)
        this.rightData = RightData.data.cate
      } else {
        RightData = await getCategoryDetailData('random/' + params.cateId)
        this.rightData = RightData.data.cate
      }
      if (RightData.success) {
        this.$refs.rightContent.changeGoodsScroll()
        this.isShowRightLoading = false
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .category {
    background: #fff;
  }
  .header {
    color: #fff;
    background: #1989FA;
    .icon {
      font-size: .16rem;
    }
  }
  .content {
    display: flex;
    height: calc(100vh - 1rem);
  }
  .left {
    flex: 0 0 .95rem;
    background: #F7F7F7;
    overflow: hidden;
  }
  .right {
    flex: 1;
    background: #fff;
    overflow: hidden;
    .loading {
      position: absolute;
      top: .5rem;
      right: 0;
      bottom: 0;
      left: 0;
    }
  }
</style>
