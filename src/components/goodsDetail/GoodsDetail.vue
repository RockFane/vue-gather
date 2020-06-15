<template>
  <div class="goods-detail">
    <base-header :fixed="true">
      <div class="left-icon" slot="left">
        <icon name="back-android"></icon>
      </div>
      <div class="title-text" slot="title" :style="style">商品详情</div>
    </base-header>
    <!-- 商品图片 -->
    <div class="goods-image">
      <van-swipe class="image-wrap" :loop="false" @change="onChange">
        <van-swipe-item v-for="(item, index) in imageList" :key="index">
          <img v-lazy="goodsData.image" />
        </van-swipe-item>
        <div class="image-pagination" slot="indicator">
          <span>{{ current + 1 }}</span>
          <span> / </span>
          <span>{{imageList.length}}</span>
        </div>
      </van-swipe>
    </div>
    <!-- 限时抢购 -->
    <div class="flash-wrap" v-if="isFlash">
      <div class="left">
        <span>限时抢购</span>
        <em>抢购中</em>
      </div>
      <div class="right">
        <span class="title">距结束: </span>
        <van-count-down :time="time" class="countdown-box">
          <template v-slot="timeData">
            <span class="item">{{ timeData.hours }}</span>
            <span class="dot">:</span>
            <span class="item">{{ timeData.minutes }}</span>
            <span class="dot">:</span>
            <span class="item">{{ timeData.seconds }}</span>
          </template>
        </van-count-down>
      </div>
    </div>
    <!-- 商品信息 -->
    <div class="section">
      <div class="goods-name">{{goodsData.name}}</div>
      <div class="goods-spec">{{goodsData.spec}}</div>
      <div class="goods-price">
        <div class="price">{{goodsData.price | moneyFormat}}</div>
        <div class="origin-price">{{goodsData.origin_price | moneyFormat}}</div>
      </div>
    </div>
    <!-- 提示 -->
    <div class="hint-part">
      <div class="time-hint">
        <icon class="icon" name="time" />
        <span class="text">最快明天08:00-08:30送达</span>
      </div>
      <div class="weight-hint">
        <icon class="icon" name="balance" />
        <span class="text">称重退差价</span>
        <icon class="icon" name="hint" />
      </div>
    </div>
    <!-- 规格 -->
    <div class="section">
      <div class="property-title">规格</div>
      <div class="property-wrap">
        <div class="name">净含量</div>
        <div class="value">约400g</div>
      </div>
      <div class="property-wrap">
        <div class="name">保存条件</div>
        <div class="value">见商品详情</div>
      </div>
    </div>
    <!-- 图片详情 -->
    <div class="goods-image-detail">
      <img v-lazy="goodsData.image" />
      <img v-lazy="goodsData.image" />
      <img v-lazy="goodsData.image" />
    </div>
    <!-- 加入购物车 -->
    <van-goods-action class="van-hairline--top">
      <van-goods-action-icon info="6">
        <div class="action-cart" slot="icon" @click="gotoPage('cart')">
          <icon name="cart"></icon>
          <div class="amount" v-if="selectedGoodsCount">{{selectedGoodsCount}}</div>
        </div>
      </van-goods-action-icon>
      <van-goods-action-button color="#1989FA" type="warning" text="加入购物车" @click="addToCart"/>
    </van-goods-action>
  </div>
</template>

<script>
import { mapMutations, mapGetters } from 'vuex'
export default {
  data () {
    return {
      style: {},
      current: 0,
      time: 30 * 60 * 60 * 1000,
      isFlash: Boolean(Number(this.$route.query.isFlash)),
      goodsData: this.$route.query,
      imageList: ['1', '2', '3']
    }
  },
  computed: {
    ...mapGetters('cart', {
      selectedGoodsCount: 'SELECTED_GOODS_COUNT'
    }),
    showSwiper () {
      return this.imageList.length
    }
  },
  mounted () {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy () {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    ...mapMutations('cart', [
      'ADD_GOODS'
    ]),
    addToCart () {
      this.ADD_GOODS({
        goodsId: this.goodsData.id,
        goodsImage: this.goodsData.image,
        goodsName: this.goodsData.name,
        goodsSpec: this.goodsData.spec,
        goodsPrice: this.goodsData.price
      })
      this.$toast({
        message: '成功加入购物车',
        duration: 800
      })
    },
    handleScroll () {
      // 页面滚动的值兼容问题
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop
      // 头部渐变背景
      if (scrollTop > 0) {
        let opacity = scrollTop / 90
        opacity = opacity > 1 ? 1 : opacity
        this.style = {
          background: `rgba(255, 255, 255, ${opacity})`,
          opacity: opacity
        }
      } else {
        this.style = {}
      }
    },
    onChange (index) {
      this.current = index
    },
    gotoPage (name, params) {
      this.$router.push({
        name: name,
        params: params
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .goods-detail {
    min-height: 100%;
    padding-bottom: .5rem;
    background: #f5f5f5;
    /deep/ .van-goods-action {
      justify-content: space-between;
      padding-right: .1rem;
    }
    /deep/ .van-goods-action-button--first,
    /deep/ .van-goods-action-button--last {
      flex: 0 0 2rem;
      margin: 0;
    }
    /deep/ .van-goods-action-icon__icon {
      display: flex;
      justify-content: center;
      align-items: center;
      width: .5rem;
      margin: 0;
    }
  }
  .section {
    padding: .1rem;
    background: #fff;
  }
  .header-wrap {
    background: transparent;
    .left-icon {
      position: relative;
      z-index: 2;
      width: .4rem;
      height: .4rem;
      line-height: .4rem;
      margin-bottom: .05rem;
      border-radius: 50%;
      text-align: center;
      color: #868892;
      background: rgba(#fff, .8);
      .icon {
        font-size: .24rem;
      }
    }
    .title-text {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
      opacity: 0;
    }
  }
  .goods-image {
    position: relative;
    height: 0;
    padding-bottom: 100%;
    background: #fff;
    overflow: hidden;
    img {
      width: 100%;
    }
    .image-wrap {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      left: 0;
    }
    .image-pagination {
      position: absolute;
      right: .15rem;
      bottom: .15rem;
      left: auto;
      width: .5rem;
      height: .22rem;
      line-height: .22rem;
      border-radius: .4rem;
      font-size: .12rem;
      text-align: center;
      color: #fff;
      background: rgba(#000, .2);
      transition: all .3s;
    }
  }
  .flash-wrap {
    display: flex;
    height: .5rem;
    .left {
      flex: 0 0 60%;
      display: flex;
      align-items: center;
      color: #fff;
      background: linear-gradient(to left, #0BCAFF, #0AB0FF 60%);
      span {
        margin-left: .15rem;
        font-size: .16rem;
      }
      em {
        margin-left: .1rem;
        font-size: .12rem;
      }
    }
    .right {
      flex: 0 0 40%;
      display: flex;
      justify-content: center;
      align-items: center;
      color: #1989FA;
      background: #BBEBFB;
      .title {
        margin-right: .05rem;
      }
      .countdown-box {
        display: flex;
        float: left;
        height: .15rem;
        line-height: .15rem;
        .item {
          width: .2rem;
          border-radius: .02rem;
          color: #fff;
          font-size: .1rem;
          text-align: center;
          vertical-align: bottom;
          background-color: #1989FA;
        }
        .dot {
          margin: 0 .02rem;
          font-size: .12rem;
          color: #1989FA;
        }
      }
      .more {
        float: right;
        font-size: .12rem;
        color: #1989FA;
      }
    }
  }
  .goods-name {
    line-height: .25rem;
    font-size: .16rem;
  }
  .goods-spec {
    line-height: .2rem;
    margin-top: .05rem;
    color: #999;
  }
  .goods-price {
    display: flex;
    line-height: .2rem;
    margin-top: .05rem;
    .price {
      color: #FE6263;
    }
    .origin-price {
      margin-left: .05rem;
      text-decoration: line-through;
      color: #B2B2B2;
    }
  }
  .hint-part {
    display: flex;
    justify-content: space-between;
    line-height: .4rem;
    padding: 0 .1rem;
    border-top: 1px solid #eee;
    background: #fff;
    .time-hint,
    .weight-hint {
      display: flex;
      .icon {
        font-size: .14rem;
        color: #DADADA;
      }
      .text {
        margin: 0 .05rem;
        font-size: .12rem;
        color: #333;
      }
    }
  }
  .property-title {
    height: .4rem;
    line-height: .4rem;
    border-bottom: 1px dotted #DCDCDC;
    font-size: .15rem;
  }
  .property-wrap {
    height: .4rem;
    line-height: .4rem;
    font-size: .12rem;
    color: #666;
    & + .property-wrap {
      border-top: 1px dotted #DCDCDC;
    }
    .name {
      display: inline-block;
      width: .8rem;
    }
    .value {
      display: inline-block;
    }
  }
  .goods-image-detail {
    margin-top: .1rem;
    img {
      display: block;
      width: 100%;
    }
  }
  .action-cart {
    position: relative;
    .icon {
      font-size: .24rem;
      color: #81838E;
    }
    .amount {
      position: absolute;
      top: 0;
      right: 0;
      min-width: .14rem;
      height: .14rem;
      line-height: .14rem;
      padding: 0 .02rem;
      border-radius: .07rem;
      font-size: .09rem;
      text-align: center;
      color: #fff;
      background: #f00;
      transform: translateX(50%) translateY(-40%);
    }
  }
</style>
