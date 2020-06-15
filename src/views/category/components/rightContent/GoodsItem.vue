<template>
  <div class="goods">
    <div class="item" v-for="(item, index) in data" :key="index" @click="goToGoodsDetail(item)">
      <div class="image">
        <img v-lazy="item.small_image" />>
      </div>
      <div class="info">
        <div class="title van-ellipsis">{{item.name}}</div>
        <div class="sub-title van-ellipsis">{{item.spec}}</div>
        <div class="tips">
          <span v-for="tips in item.tips" :key="tips">{{tips}}</span>
        </div>
        <div class="price-wrap">
          <div class="price">
            <span>{{item.price | moneyFormat}}</span>
          </div>
          <div class="origin-price">
            <span>{{item.origin_price | moneyFormat}}</span>
          </div>
          <div class="cart" @click.stop="addToCart(item)">
            <icon name="cart"></icon>
            <div class="amount" v-if="goodNum[item.id]">{{goodNum[item.id]}}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapMutations, mapGetters } from 'vuex'
export default {
  props: {
    data: {
      type: Array
    }
  },
  computed: {
    ...mapGetters('cart', {
      goodNum: 'SINGLE_GOODS_COUNT'
    })
  },
  methods: {
    ...mapMutations('cart', [
      'ADD_GOODS'
    ]),
    addToCart (item) {
      this.ADD_GOODS({
        goodsId: item.id,
        goodsImage: item.small_image,
        goodsName: item.name,
        goodsSpec: item.spec,
        goodsPrice: item.price
      })
      this.$toast({
        message: '成功加入购物车',
        duration: 800
      })
    },
    goToGoodsDetail (item) {
      this.$router.push({
        path: 'goodsDetail',
        query: {
          id: item.id,
          image: item.small_image,
          name: item.name,
          spec: item.spec,
          price: item.price,
          origin_price: item.origin_price,
          isFlash: 0
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .item {
    position: relative;
    padding-top: .1rem;
    padding-bottom: .1rem;
    padding-left: .8rem;
    & + .item {
      border-top: .01rem solid #eee;
    }
    .image {
      position: absolute;
      top: .1rem;
      left: 0;
      width: .8rem;
      height: .8rem;
      border-radius: .02rem;
      background: #fff;
      overflow: hidden;
      img {
        display: block;
        width: 100%;
      }
    }
    .info {
      padding: 0 .1rem;
    }
    .title {
      max-height: .3rem;
      line-height: .15rem;
      font-size: .12rem;
    }
    .sub-title {
      line-height: .14rem;
      margin: .05rem 0;
      font-size: .1rem;
      color: #93999f;
    }
    .tips {
      display: flex;
      height: .15rem;
      span {
        line-height: .13rem;
        padding: 0 .05rem;
        border: .01rem solid;
        border-radius: .02rem;
        font-size: .08rem;
        color: #FF5030;
        & + span {
          margin-left: .05rem;
        }
      }
    }
    .price-wrap {
      position: relative;
      height: .26rem;
      padding-top: .06rem;
      .price {
        display: inline-block;
        line-height: .2rem;
        font-weight: bold;
        font-size: .12rem;
        color: #F23030;
      }
      .origin-price {
        display: inline-block;
        line-height: .2rem;
        margin-left: .05rem;
        font-size: .1rem;
        text-decoration: line-through;
        color: #686868;
      }
      .cart {
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        top: 0;
        right: 0;
        width: .26rem;
        height: .26rem;
        border-radius: 50%;
        background: #17A1FF;
        .icon {
          font-size: .14rem;
          color: #fff;
          transform: rotate(-5deg);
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
          transform: translateX(30%) translateY(-20%);
        }
      }
    }
  }
</style>
