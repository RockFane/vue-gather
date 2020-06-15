<template>
  <div class="home-tabgoods">
    <van-tabs
      :offset-top="HeaderTop"
      :line-height="2"
      sticky
      swipeable
      animated
    >
      <van-tab v-for="(item, index) in tab" :key="index">
        <div class="tab-title" slot="title">
          <p class="title">{{item.title}}</p>
          <p class="subtitle">{{item.subtitle}}</p>
        </div>
        <list-goods :data="tabList[index]"></list-goods>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script>
import ListGoods from '@/components/listGoods/ListGoods'
export default {
  props: {
    HeaderTop: Number,
    tab: Array,
    tabList: Array
  },
  components: {
    ListGoods
  }
}
</script>

<style lang="scss" scoped>
  .home-tabgoods {
    margin-top: .1rem;
    /deep/ .van-tabs--line .van-tabs__wrap {
      height: .6rem;
    }
    /deep/ .van-tabs__nav--line {
      padding-bottom: 0;
      transition: all .1s;
    }
    /deep/ .van-tabs__wrap--scrollable .van-tab {
      flex: 0 0 25% !important;
      padding: 0;
    }
    /deep/ .van-sticky--fixed {
      .van-tabs__nav--line {
        background: #fff;
      }
    }
    /deep/ .van-tabs__line {
      display: none;
    }
    /deep/ .van-tab--active {
      .title {
        color: #1989FA;
      }
      .subtitle {
        border-radius: .15rem;
        color: #fff;
        background: #1989FA;
      }
    }
  }
  .tab-title {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding-top: .1rem;
    font-size: 0;
    .title {
      width: 100%;
      line-height: .15rem;
      border-right: 1px solid #eee;
      font-size: .12rem;
    }
    .subtitle {
      line-height: .15rem;
      margin-top: .1rem;
      padding: 0 .05rem;
      font-size: .09rem;
    }
  }
</style>
