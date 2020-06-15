<template>
  <div class="fixed-wrap sale-goods">
    <base-header title="促销商品" :fixed="true"></base-header>
    <waterfall :col="col" :data="data">
      <div class="goods-item" v-for="(item, index) in data" :key="index" @click="goToGoodsDetail(item)">
        <div class="image">
          <img v-lazy="item.small_image" />
        </div>
        <div class="goods-info">
          <div class="name">{{item.name}}</div>
          <div class="spec">{{item.spec}}</div>
          <div class="price-wrap">
            <div class="price">{{item.price | moneyFormat}}</div>
            <div class="origin-price">{{item.origin_price | moneyFormat}}</div>
          </div>
        </div>
        <div class="btn" @click.stop="addToCart(item)">加入购物车</div>
      </div>
    </waterfall>
    <div class="loadmore" @click="loadmore" v-show="showLoadmore">{{loadmoreMessage}}</div>
  </div>
</template>

<script>
import { mapMutations } from 'vuex'
import { getSaleGoods } from '@/api'
export default {
  data () {
    return {
      data: [],
      col: 2,
      saleIndex: 1,
      maxSale: 10, // 最多请求 10组数据
      showLoadmore: true
    }
  },
  computed: {
    loadmoreMessage () {
      let message = '点击加载更多'
      if (this.saleIndex === this.maxSale) {
        message = '没有更多了'
      }
      return message
    }
  },
  mounted () {
    this._initData()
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
        path: '/dashboard/goodsDetail',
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
    },
    async _initData () {
      const response = await getSaleGoods('sale01')
      this.data = response.data.list
    },
    async loadmore () {
      if (this.saleIndex === this.maxSale) {
        return
      }
      ++this.saleIndex
      this.showLoadmore = false
      const response = await getSaleGoods('random/sale' + this.saleIndex)
      if (response.success) {
        this.data = this.data.concat(response.data.list)
        setTimeout(() => {
          this.showLoadmore = true
        }, 600)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .sale-goods {
    padding-top: .5rem;
    overflow-y: auto;
    /deep/ .vue-waterfall-column:nth-of-type(2){
      padding-left: .1rem;
      padding-right: .05rem;
    }
    /deep/ .vue-waterfall-column:nth-of-type(3){
      padding-left: .05rem;
      padding-right: .1rem;
    }
  }
  .goods-item {
    margin-top: .1rem;
    border-radius: .05rem;
    background: #fff;
    overflow: hidden;
    .image {
      position: relative;
      height: 0;
      padding-bottom: 100%;
      overflow: hidden;
      img {
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        width: 100%;
      }
    }
    .goods-info {
      padding: 0 .05rem;
      .name {
        line-height: .2rem;
        margin-top: .1rem;
        font-size: .14rem;
      }
      .spec {
        line-height: .15rem;
        margin-top: .05rem;
      }
      .price-wrap {
        display: flex;
        line-height: .15rem;
        margin-top: .05rem;
        .price {
          font-weight: bold;
          font-size: .12rem;
          color: #f23030;
        }
        .origin-price {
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
    .btn {
      height: .3rem;
      line-height: .3rem;
      margin-top: .1rem;
      text-align: center;
      color: #fff;
      background: #1989FA;
    }
  }
  .loadmore {
    height: .4rem;
    line-height: .4rem;
    text-align: center;
  }
</style>
