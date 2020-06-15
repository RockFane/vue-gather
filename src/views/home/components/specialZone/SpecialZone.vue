<template>
  <div class="home-special">
    <div class="special-item" v-for="(item, index) in special" :key="index">
      <div
      class="item-title"
      :style="`
        color: transparent;
        background-image: linear-gradient(120deg, ${item.title_color_1}, ${item.title_color_2});
        -webkit-background-clip: text
      `"
      >
      {{item.name}}
      </div>
      <div class="item-sub-title">{{item.subtitle}}</div>
      <div class="item-img-wrap">
        <img :src="item.image_recommend[0]" alt="">
        <img :src="item.image_recommend[1]" alt="">
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    special: Array
  }
}
</script>

<style lang="scss" scoped>
  .home-special {
    display: flex;
    flex-wrap: wrap;
    width: 3.55rem;
    margin: .1rem auto 0;
    border-radius: .05rem;
    background: #fff;
  }
  .special-item {
    flex: 0 0 50%;
    padding: .1rem;
    border-right: .01rem solid #eee;
    &:nth-of-type(2n) {
      border-right: none;
    }
    &:nth-of-type(-n + 2) {
      border-bottom: .01rem solid #eee;
    }
    .item-title {
      line-height: .2rem;
      font-size: .14rem;
      color: #333;
    }
    .item-sub-title {
      line-height: .15rem;
      margin-top: .025rem;
      font-size: .1rem;
      color: #808080;
    }
    .item-img-wrap {
      display: flex;
      justify-content: space-between;
      margin-top: .05rem;
      padding: 0 .05rem;
      img {
        width: .6rem;
        height: .6rem;
      }
    }
  }
</style>
