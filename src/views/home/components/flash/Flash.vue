<template>
  <div class="home-flash">
    <div class="title-wrap">
      <div class="title">限时抢购</div>
      <van-count-down :time="time" class="countdown-box">
        <template v-slot="timeData">
          <span class="item">{{ timeData.hours }}</span>
          <span class="dot">:</span>
          <span class="item">{{ timeData.minutes }}</span>
          <span class="dot">:</span>
          <span class="item">{{ timeData.seconds }}</span>
        </template>
      </van-count-down>
      <div class="more">更多</div>
    </div>
    <slider-goods :data="flash.product_list"></slider-goods>
  </div>
</template>

<script>
import SliderGoods from './SliderGoods'
export default {
  components: {
    SliderGoods
  },
  props: {
    flash: Object
  },
  data () {
    return {
      time: 86400000
    }
  },
  mounted () {
    this.getDD()
  },
  methods: {
    getDD () {
      const currentTime = new Date().getTime()
      const endTime = new Date().getTime() + 86400000
      this.time = (endTime - currentTime)
    }
  }
}
</script>

<style lang="scss" scoped>
  .home-flash {
    .title-wrap {
      height: .2rem;
      line-height: .2rem;
      margin-bottom: .1rem;
      padding: 0 .1rem;
      .title {
        float: left;
        margin-right: .1rem;
        padding-left: .1rem;
        border-left: .05rem solid #1989FA;
        font-weight: bold;
        font-size: .18rem;
      }
    }
    .countdown-box {
      display: flex;
      float: left;
      height: .15rem;
      line-height: .15rem;
      margin-top: .025rem;
      .item {
        width: .2rem;
        border-radius: .02rem;
        color: #fff;
        font-size: .1rem;
        text-align: center;
        vertical-align: bottom;
        background-color: #111;
      }
      .dot {
        margin: 0 .02rem;
        font-size: .12rem;
      }
    }
    .more {
      float: right;
      font-size: .12rem;
      color: #1989FA;
    }
  }
</style>
