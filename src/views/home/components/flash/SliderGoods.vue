<template>
  <div class="goods">
    <swiper class="item-wrap" :options="goodsSwiper">
      <swiper-slide class="item" v-for="(item, index) in data" :key="index">
        <div @click="goToGoodsDetail(item)">
          <div class="image">
            <img v-lazy="item.small_image" />
          </div>
          <div class="title van-multi-ellipsis--l2">{{item.name}}</div>
          <div class="price-wrap">
            <div class="price">
              <span>{{item.price | moneyFormat}}</span>
            </div>
            <div class="original-price">
              <span>{{item.origin_price | moneyFormat}}</span>
            </div>
            <div class="cart" @click.stop="addToCart(item)">
              <icon name="cart"></icon>
              <div class="amount" v-if="goodNum[item.id]">{{goodNum[item.id]}}</div>
            </div>
          </div>
        </div>
      </swiper-slide>
    </swiper>
  </div>
</template>

<script>
import { mapMutations, mapGetters } from 'vuex'
export default {
  props: {
    data: Array
  },
  data () {
    return {
      goodsSwiper: {
        slidesPerView: 'auto',
        freeMode: true
      }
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
          isFlash: 1
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .goods {
    width: 100%;
    height: 100%;
    overflow: hidden;
  }
  .item-wrap {
    display: flex;
    height: 100%;
    overflow: hidden;
    .item {
      flex: 0 0 1rem;
      padding-left: .1rem;
      &:last-of-type {
        margin-right: .1rem;
      }
      .image {
        position: relative;
        width: 100%;
        height: 0;
        margin: 0 auto;
        padding-bottom: 100%;
        background: #eee;
        img {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          left: 0;
          width: 100%;
        }
      }
      .title {
        height: .3rem;
        line-height: .15rem;
        margin-top: .025rem;
        margin-bottom: .025rem;
        font-size: .12rem;
      }
      .price-wrap {
        position: relative;
        padding-bottom: .05rem;
        .price {
          max-width: calc(100% - .3rem);
          line-height: .15rem;
          font-weight: bold;
          font-size: .1rem;
          color: #f23030;
        }
        .original-price {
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
          top: 0;
          right: .05rem;
          width: .25rem;
          height: .25rem;
          border-radius: 50%;
          background: #1989FA;
          i {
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
  }
</style>
