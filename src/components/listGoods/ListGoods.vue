<template>
  <div class="goods">
    <div class="item" v-for="(item, index) in data" :key="index" @click="goToGoodsDetail(item)">
      <div class="image">
        <img v-lazy="item.small_image" />
      </div>
      <div class="info">
        <div class="title van-multi-ellipsis--l2">{{item.name}}</div>
        <div class="sub-title van-ellipsis">{{item.spec}}</div>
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
    data: Array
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
  .goods {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding: .1rem;
  }
  .item {
    flex: 0 0 1.725rem;
    margin-top: .1rem;
    border-radius: .05rem;
    background: #fff;
    overflow: hidden;
    box-shadow: 0 0 .6rem #ebedf0;
    &:nth-of-type(-n + 2) {
      margin-top: 0;
    }
    .image {
      img {
        width: 100%;
      }
    }
    .info {
      position: relative;
      height: .95rem;
      padding: .05rem .1rem .35rem .1rem;
    }
    .title {
      max-height: .3rem;
      line-height: .15rem;
      font-size: .12rem;
    }
    .sub-title {
      line-height: .1rem;
      margin: .05rem 0 .1rem;
      font-size: .09rem;
    }
    .price-wrap {
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      padding: 0 .1rem .1rem .1rem;
      .price {
        max-width: calc(100% - .3rem);
        line-height: .15rem;
        font-weight: bold;
        font-size: .1rem;
        color: #f23030;
      }
      .origin-price {
        max-width: calc(100% - .3rem);
        line-height: .1rem;
        font-size: .09rem;
        text-decoration: line-through;
        color: #686868;
      }
      .cart {
        display: flex;
        justify-content: center;
        align-items: center;
        position: absolute;
        bottom: .1rem;
        right: .1rem;
        width: .25rem;
        height: .25rem;
        border-radius: 50%;
        background: #1989FA;
        i {
          font-size: .12rem;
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
