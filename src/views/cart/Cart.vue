<template>
  <div class="cart">
    <base-header class="header" title="购物车" :go-back="false" :fixed="true">
      <div
        slot="right"
        :style="(selectedGoodsCount > 0) ? 'color: #fff' : 'color: rgba(255, 255, 255, .5)'"
        @click="delSelectedGoods"
      >
        删除
      </div>
    </base-header>
    <!-- 空购物车 -->
    <div class="empty-cart" v-show="isShowEmptyCart">
      <img src="@/assets/empty-cart.png" alt="">
      <div class="text">购物车还是空的</div>
      <router-link class="btn" tag="div" to="/">去逛逛</router-link>
    </div>
    <!-- 商品列表 -->
    <div class="cart-list" v-show="!isShowEmptyCart">
      <div class="cart-item van-hairline--bottom" v-for="(item, index) in cartList" :key="index">
        <div class="checkbox" :class="{checked: item.checked}" @click="singleGoods(item.id)">
          <icon name="roundcheckfill" v-if="item.checked"></icon>
          <icon name="round" v-else></icon>
        </div>
        <div class="image">
          <img v-lazy="item.image" />
        </div>
        <div class="content">
          <div class="name van-multi-ellipsis--l2">{{item.name}}</div>
          <div class="price-wrap">
            <div class="price">{{item.price | moneyFormat}}</div>
            <div class="number-calculator">
              <div class="reduce" @click="reduceGoods(item.id, item.num)">
                <icon name="minus" />
              </div>
              <div class="value">
                <van-field :value="item.num" readonly />
              </div>
              <div class="add" @click="addGoods(item)">
                <icon name="plus" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 提交订单 -->
    <van-submit-bar
      class="van-hairline--bottom"
      button-type="info"
      :disabled="!(selectedGoodsCount > 0)"
      :button-text="submitBarButtonText"
      :price="selectedGoodsPrice * 100"
      @submit="goToOrder"
    >
      <van-checkbox v-model="isCheckedAll" checked-color="#1989FA">
        <icon
          class="check-all-icon"
          slot="icon"
          slot-scope="props"
          :name="props.checked ? 'roundcheckfill' : 'round'"
          :class="props.checked ? 'check' : ''"
        ></icon>
        全选
      </van-checkbox>
    </van-submit-bar>
    <!-- 推荐商品 -->
    <div class="recommend-goods">
      <div class="title">为你推荐</div>
      <list-goods class="list" :data="recommendData"></list-goods>
    </div>
    <Loading :show="isShowLoading"></Loading>
  </div>
</template>

<script>
import { mapState, mapMutations, mapGetters } from 'vuex'
import ListGoods from '@/components/listGoods/ListGoods'
import { getRecommend } from '@/api'
export default {
  components: {
    ListGoods
  },
  data () {
    return {
      recommendData: [],
      isShowLoading: true
    }
  },
  computed: {
    ...mapState('cart', [
      'cartList'
    ]),
    ...mapGetters('cart', {
      // 选中的商品数量
      selectedGoodsCount: 'SELECTED_GOODS_COUNT',
      // 选中的商品价格
      selectedGoodsPrice: 'SELECTED_GOODS_PRICE'
    }),
    // 结算按钮文字
    submitBarButtonText () {
      return `去结算(${this.selectedGoodsCount})`
    },
    // 是否全选
    isCheckedAll: {
      /**
       * https://cn.vuejs.org/v2/guide/computed.html#%E8%AE%A1%E7%AE%97%E5%B1%9E%E6%80%A7%E7%9A%84-setter
       */
      get () {
        let flag = this.totalCount > 0 // 有商品 true 没商品 false
        const cartList = this.cartList
        Object.values(cartList).forEach((item) => {
          if (!item.checked) {
            flag = false // 商品列表中有没选中的返回 false
          }
        })
        return flag
      },
      set (flag) {
        const isCheckedAll = !flag // get 返回 false 全选, get 返回 true 反选
        this.SELECT_ALL_GOODS({
          isCheckedAll: isCheckedAll
        })
      }
    },
    // 购物车商品总数量
    totalCount () {
      return Object.keys(this.cartList).length
    },
    // 是否显示空购物车
    isShowEmptyCart () {
      let isShowEmptyCart = true
      if (this.totalCount > 0) {
        isShowEmptyCart = false
      }
      return isShowEmptyCart
    }
  },
  created () {
    this._initData()
  },
  methods: {
    ...mapMutations('cart', [
      'ADD_GOODS',
      'REDUCE_GOODS',
      'SELECT_SINGLE_GOODS',
      'SELECT_ALL_GOODS',
      'DELETE_SELECTED_GOODS'
    ]),
    // 增加商品
    addGoods (item) {
      this.ADD_GOODS({
        goodsId: item.id,
        goodsImage: item.image,
        goodsName: item.name,
        goodsSpec: item.spec,
        goodsPrice: item.price
      })
    },
    // 减少商品
    reduceGoods (id, num) {
      if (num > 1) {
        this.REDUCE_GOODS({
          goodsId: id
        })
      } else {
        const self = this
        this.$dialog.confirm({
          message: '确定删除该商品吗?'
        }).then(() => {
          self.REDUCE_GOODS({
            goodsId: id
          })
        }).catch(() => {
        })
      }
    },
    // 单选商品
    singleGoods (id) {
      this.SELECT_SINGLE_GOODS({
        goodsId: id
      })
    },
    // 删除选中商品
    delSelectedGoods () {
      if (this.selectedGoodsCount > 0) {
        const self = this
        this.$dialog.confirm({
          message: '确定删除勾选商品吗?'
        }).then(() => {
          self.DELETE_SELECTED_GOODS()
        }).catch(() => {
        })
      }
    },
    // 结算
    goToOrder () {
      if (this.selectedGoodsCount > 0) {
        this.$router.push({
          name: 'order'
        })
      } else {
        this.$toast('请选择商品后再结算')
      }
    },
    async _initData () {
      const response = await getRecommend('cart')
      if (response.success) {
        const data = response.data
        this.recommendData = data.product_list
      }
      this.isShowLoading = false
    }
  }
}
</script>

<style lang="scss" scoped>
  .cart {
    min-height: 100%;
    padding: .5rem .1rem 1rem;
    background: #f5f5f5;
    /deep/ .van-submit-bar {
      bottom: .5rem;
    }
    /deep/ .van-submit-bar__bar {
      padding: 0 .1rem;
      font-size: .12rem;
    }
    /deep/ .van-submit-bar__price {
      color: #F23030;
    }
    /deep/ .van-submit-bar__price {
      font-size: .1rem;
    }
    /deep/ .van-submit-bar__price--integer {
      font-size: .14rem;
    }
    /deep/ .van-submit-bar__button {
      width: auto;
      min-width: 1rem;
    }
    /deep/ .van-button--disabled {
      background: #ddd;
      opacity: 1;
    }
    /deep/ .van-checkbox__icon {
      height: .16rem;
      line-height: .16rem;
      font-size: .16rem;
    }
    .check-all-icon {
      font-size: .2rem;
      color: #ddd;
      &.check {
        color: #1989FA;
      }
    }
  }
  .header {
    color: #fff;
    background: #1989FA;
  }
  .cart-list {
    margin-top: .1rem;
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
  }
  .cart-item {
    display: flex;
    padding: .1rem;
    &:last-of-type {
      &::after {
        display: none;
      }
    }
    .checkbox {
      display: flex;
      align-items: center;
      flex: 0 0 .15rem;
      margin-right: .1rem;
      color: #ddd;
      &.checked {
        color: #1989FA;
      }
      .icon {
        font-size: .15rem;
      }
    }
    .image {
      flex: 0 0 .6rem;
      height: .6rem;
      margin-right: .1rem;
      border-radius: .04rem;
      background: #F8F8F8;
      overflow: hidden;
      img {
        width: 100%;
      }
    }
    .content {
      flex: 1;
      .name {
        height: .36rem;
        line-height: .18rem;
        font-size: .12rem;
      }
      .price-wrap {
        display: flex;
        justify-content: space-between;
        line-height: .2rem;
        margin-top: .04rem;
        .price {
          flex: 1;
          margin-right: .1rem;
          font-size: .14rem;
          color: #F23030;
        }
      }
      .number-calculator {
        display: flex;
        height: .2rem;
        border-radius: .02rem;
        background: #f7f7f7;
        overflow: hidden;
        .reduce,
        .add {
          width: .2rem;
          height: .2rem;
          line-height: .2rem;
          text-align: center;
        }
        .value {
          width: .3rem;
          border-left: .01rem solid #fff;
          border-right: .01rem solid #fff;
          /deep/ .van-cell {
            padding: 0;
            border: none;
            font-size: .12rem;
            background: none;
          }
          /deep/ .van-field__control {
            height: .2rem;
            line-height: .2rem;
            text-align: center;
          }
        }
      }
    }
  }
  .empty-cart {
    width: 3.55rem;
    height: 2rem;
    margin-top: .1rem;
    padding: .1rem;
    border-radius: .1rem;
    text-align: center;
    background: #fff;
    img {
      width: 1rem;
    }
    .text {
      margin-top: .1rem;
      font-size: .16rem;
      color: #333;
    }
    .btn {
      display: inline-block;
      width: .8rem;
      height: .3rem;
      line-height: .28rem;
      margin-top: .15rem;
      border: .01rem solid #f2f2f2;
      border-radius: .3rem;
      color: #666;
    }
  }
  .recommend-goods {
    margin-top: .1rem;
    .title {
      line-height: .3rem;
      text-align: center;
      background: #fff;
    }
    .list {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      margin-top: .1rem;
      padding: 0;
      /deep/ .item {
        margin-top: 0;
        margin-bottom: .1rem;
      }
    }
  }
</style>
