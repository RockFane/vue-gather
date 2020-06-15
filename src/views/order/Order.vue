<template>
  <div class="order">
    <base-header title="填写订单" :fixed="true"></base-header>
    <!-- 选择地址 -->
    <div class="order-row">
      <contact-card @click="gotoPage('addressList')" :address-info="addressInfo"></contact-card>
    </div>
    <!-- 选择送达时间 -->
    <div class="order-row">
      <!-- 送达时间 -->
      <van-cell title="送达时间" is-link :border="false" @click="clickTimeSelect">
        <div class="delivery-time-label" slot="label" @click="showQuestionInfo('delivery')">
          <span>超过十分钟可获得积分补偿</span>
          <icon name="question"></icon>
        </div>
        <div class="delivery-time-value" slot="default">{{deliveryTime}}</div>
      </van-cell>
      <!-- 商品列表 -->
      <div class="order-goods-wrap van-hairline--top">
        <scroll-view class="left" :data="selectedGoodsList" :scrollX="true">
          <ul class="good-list" ref="goodList">
            <li v-for="(item, index) in selectedGoodsList" ref="goodListItem" :key="index">
              <img v-lazy="item.image" />
            </li>
          </ul>
        </scroll-view>
        <div class="right" @click="gotoPage('orderGoodsList')">
          <div class="text">共{{selectedGoodsCount}}件</div>
          <icon name="right"></icon>
        </div>
      </div>
    </div>
    <!-- 选择支付方式 -->
    <div class="order-row">
      <van-radio-group v-model="payment">
        <van-cell-group>
          <div class="payment-title" slot="title">
            支付方式
          </div>
          <van-cell v-for="(item, index) in paymentList" :key="index" :border="false" @click="payment = item.name">
            <div class="payment" slot="default" :class="item.icon">
              <icon :name="item.icon"></icon>
              <div class="text">{{item.name}}</div>
            </div>
            <van-radio slot="right-icon" :name="item.name" />
          </van-cell>
        </van-cell-group>
      </van-radio-group>
    </div>
    <!-- 优惠券 / 积分 -->
    <div class="order-row">
      <van-cell title="优惠券" is-link :border="false" @click="gotoPage('orderCoupon')">
        <div slot="default" v-if="couponInfo">-{{couponInfo.money | moneyFormat}}</div>
      </van-cell>
      <van-cell class="van-hairline--top">
        <div class="integral-wrap" slot="default">
          <div class="title">积分</div>
          <div class="content" @click="showQuestionInfo('integral')">
            <span>共{{integral}}，满500可用</span>
            <icon name="question"></icon>
          </div>
        </div>
      </van-cell>
    </div>
    <!-- 备注 -->
    <div class="order-row">
      <van-cell title="备注" is-link :value="remarks" @click="gotoPage('orderRemarks')"></van-cell>
    </div>
    <!-- 金额结算 -->
    <div class="order-row">
      <van-cell title="商品金额" :value="selectedGoodsPrice | moneyFormat"></van-cell>
      <van-cell title="配送费" value="¥0.00"></van-cell>
      <van-cell title="积分抵扣" v-show="integral >= 500">
        <div slot="default">-{{integralToMoney | moneyFormat}}</div>
      </van-cell>
    </div>
    <!-- 提交订单 -->
    <van-submit-bar
      :price="actuallyPrice"
      button-text="提交订单"
      button-type="info"
      @submit="onSubmit"
    ></van-submit-bar>
    <!-- 商品结算清单 -->
    <van-popup v-model="inventory">
      <div class="table">
        <div class="cell" v-if="addressInfo">
          <div class="title">收货地址</div>
          <div class="content">
            <p>收货地址: {{addressInfo.address}}{{addressInfo.street_number}}</p>
            <p>联系人: {{addressInfo.name}}{{addressInfo.sex}}</p>
            <p>电话: {{addressInfo.mobile}}</p>
            <p></p>
          </div>
        </div>
        <div class="cell">
          <div class="title">送达时间</div>
          <div class="content">
            <p>{{deliveryTime}}</p>
          </div>
        </div>
        <div class="cell">
          <div class="title">商品清单</div>
          <div class="content">
            <p>
              <span>商品名称</span>
              <span>单价</span>
              <span>数量</span>
              <span>合计</span>
            </p>
            <p v-for="(item, index) in selectedGoodsList" :key="index">
              <span>{{item.name}}</span>
              <span>{{item.price | moneyFormat}}</span>
              <span>{{item.num}}</span>
              <span>{{item.num * item.price | moneyFormat}}</span>
            </p>
            <p>
              <span></span>
              <span>{{selectedGoodsPrice | moneyFormat}}</span>
            </p>
          </div>
        </div>
        <div class="cell">
          <div class="title">支付方式</div>
          <div class="content">
            <p>{{payment}}</p>
          </div>
        </div>
        <div class="cell">
          <div class="title">优惠券/积分抵扣</div>
          <div class="content">
            <p v-if="couponInfo">
              <span>优惠券</span>
              <span>-{{couponInfo.money | moneyFormat}}</span>
            </p>
            <p>
              <span>积分抵扣</span>
              <span>-{{integralToMoney | moneyFormat}}</span>
            </p>
          </div>
        </div>
        <div class="cell">
          <div class="title">备注</div>
          <div class="content">
            <p>{{remarks ? remarks : '无'}}</p>
          </div>
        </div>
        <div class="cell">
          <div class="title">金额结算</div>
          <div class="content">
            <p>
              <span>配送费</span>
              <span>¥0.00</span>
            </p>
            <p>
              <span>实付金额</span>
              <span>{{actuallyPrice / 100 | moneyFormat}}</span>
            </p>
          </div>
        </div>
      </div>
    </van-popup>
    <!-- 送达时间选择器 -->
    <van-popup v-model="isShowTimeSelect" position="bottom">
      <time-select :data="timeSelectList" @close="clickTimeSelect" @save="selectTime"></time-select>
    </van-popup>
    <!-- 子路由出口 -->
    <transition
      enter-active-class="animated faster slideInRight"
      leave-active-class="animated faster slideOutRight"
    >
      <router-view></router-view>
    </transition>
  </div>
</template>

<script>
import { mapState, mapGetters } from 'vuex'
import { getTimeSelect } from '@/api'
import ContactCard from './components/contactCard/ContactCard'
import TimeSelect from './components/timeSelect/TimeSelect'
export default {
  components: {
    ContactCard,
    TimeSelect
  },
  data () {
    return {
      inventory: false,
      isShowTimeSelect: false,
      timeSelectList: [],
      deliveryTime: '',
      integral: 1000, // 积分
      payment: '支付宝支付',
      paymentList: [
        {
          name: '支付宝支付',
          icon: 'alipay'
        },
        {
          name: '微信支付',
          icon: 'wechatpay'
        },
        {
          name: '花呗支付',
          icon: 'huabei'
        }
      ]
    }
  },
  computed: {
    ...mapState('user', {
      remarks: 'orderRemarks'
    }),
    ...mapGetters('user', {
      addressInfo: 'CHOOSE_SHIPPING_ADDRESS_INFO',
      couponInfo: 'CHOOSE_COUPON_INFO'
    }),
    ...mapGetters('cart', {
      selectedGoodsList: 'SELECTED_GOODS_LIST',
      selectedGoodsCount: 'SELECTED_GOODS_COUNT',
      selectedGoodsPrice: 'SELECTED_GOODS_PRICE'
    }),
    // 实付金额
    actuallyPrice () {
      let finalPrice
      // 使用积分抵扣
      if (this.integral >= 500) {
        finalPrice = this.selectedGoodsPrice - this.integralToMoney
      } else {
        finalPrice = this.selectedGoodsPrice
      }
      if (this.couponInfo) {
        finalPrice = finalPrice - this.couponInfo.money
      }
      finalPrice = finalPrice * 100 // Vant SubmitBar 组件 price格式
      return finalPrice
    },
    // 积分换现金
    integralToMoney () {
      return this.integral / 100
    }
  },
  mounted () {
    this._initTimeSelect()
    this.$nextTick(() => {
      if (this.selectedGoodsList.length > 0) {
        this._initList()
      }
    })
  },
  methods: {
    selectTime (res) {
      this.deliveryTime = res
      this.isShowTimeSelect = false
    },
    clickTimeSelect () {
      this.isShowTimeSelect = !this.isShowTimeSelect
    },
    // 提交订单
    onSubmit () {
      this.inventory = true
    },
    gotoPage (name, params) {
      this.$router.push({
        name: name,
        params: params
      })
    },
    // 问题回答
    showQuestionInfo (name) {
      switch (name) {
        case 'delivery':
          this.$dialog.alert({
            message: '配送时间段内超时10分钟可获得超时积分'
          }).then(() => {
          })
          break
        case 'integral':
          this.$dialog.alert({
            message: '积分大于500(含), 每100积分抵用现金1元'
          }).then(() => {
          })
          break
      }
    },
    async _initTimeSelect () {
      const response = await getTimeSelect()
      this.timeSelectList = response.data.time
    },
    _initList () {
      let elWidth = 0
      const el = this.$refs.goodListItem
      const elMargin = 10 * el.length
      const remfontSize = parseInt(document.documentElement.style.fontSize)
      const slideWidth = elMargin * remfontSize / 100
      for (let i = 0; i < el.length; i++) {
        elWidth += el[i].clientWidth
      }
      const goodListWidth = (elWidth + slideWidth) / remfontSize + 'rem'
      this.$refs.goodList.style.width = goodListWidth
    }
  }
}
</script>

<style lang="scss" scoped>
  .order {
    min-height: 100%;
    padding-top: .5rem;
    padding-bottom: 1rem;
    background: #f5f5f5;
    /deep/ .van-submit-bar__bar {
      padding: 0 .1rem;
    }
    /deep/ .van-submit-bar__price {
      font-size: .16rem;
      color: #F23030;
    }
    /deep/ .van-cell-group__title {
      padding: .1rem .16rem;
    }
  }
  .order-row {
    margin-top: .12rem;
    background: #fff;
  }
  .delivery-time-label {
    .icon {
      display: inline-block;
      margin-left: .05rem;
    }
  }
  .delivery-time-value {
    font-size: .12rem;
  }
  .order-goods-wrap {
    display: flex;
    padding: .1rem .16rem;
    background: #fff;
    white-space: nowrap;
    .left {
      flex: 1;
      overflow: hidden;
    }
    .good-list {
      li {
        display: inline-block;
        width: .4rem;
        margin-right: .1rem;
        img {
          display: block;
          width: 100%;
        }
      }
    }
    .right {
      display: flex;
      align-items: center;
      padding-left: .1rem;
      color: #969799;
      .text {
        font-size: .14rem;
      }
      .icon {
        font-size: .17rem;
      }
    }
  }
  .payment-title {
    line-height: .25rem;
    font-size: .16rem;
    color: #000;
  }
  .payment {
    display: flex;
    &.wechatpay {
      color: #00B700;
    }
    &.alipay {
      color: #07A0F8;
    }
    &.huabei {
      color: #00ADE8;
    }
    .text {
      color: #000;
    }
    .icon {
      margin-right: .05rem;
      font-size: .18rem;
    }
  }
  .integral-wrap {
    display: flex;
    .title {
      margin-right: .2rem;
    }
    .content {
      display: flex;
      .icon {
        margin-left: .05rem;
        color: #969799;
      }
    }
  }
  .table {
    width: 3.55rem;
    max-height: 90vh;
    padding: .1rem;
    background: #f5efe8;
    overflow-y: auto;
    .cell {
      .title {
        line-height: .3rem;
        margin-top: .1rem;
        margin-bottom: .1rem;
        border-bottom: 1px solid #333;
        font-weight: bold;
        font-size: .14rem;
      }
      .content {
        font-size: .12rem;
        p {
          display: flex;
          justify-content: space-between;
          line-height: .2rem;
          padding-left: .1rem;
          span {
            flex: 1;
            text-align: right;
            &:nth-of-type(1) {
              flex: 4;
              text-align: left;
            }
            &:nth-of-type(3) {
              text-align: center;
            }
          }
        }
      }
    }
  }
</style>
