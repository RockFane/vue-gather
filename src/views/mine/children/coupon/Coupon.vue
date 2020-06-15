<template>
  <div class="fixed-wrap coupon">
    <base-header class="van-hairline--bottom" title="优惠券"></base-header>
    <van-tabs
      v-model="active"
      color="#1989FA"
      sticky
      swipeable
      animated
      :line-height="2"
      :border="false"
      :lazy-render="false"
    >
      <van-tab v-for="(item, index) in dataList" :key="index" :title="item.name">
        <scroll-view class="tab-content">
          <div class="coupon-list" >
            <div class="coupon-item" v-if="item.name === '未使用'">
              <van-field v-model="redeemCode" placeholder="请输入兑换码">
                <div class="redeem-btn" slot="button" @click="onExchange(redeemCode)">兑换</div>
              </van-field>
            </div>
            <div
              class="coupon-item"
              v-for="(sitem, index) in item.list"
              :key="index"
              :style="item.id !== 'unused' ? 'filter: grayscale(100%)' : ''"
            >
              <div class="content" :class="{close: sitem.description_new === ''}">
                <div class="left-wrap">
                  <div class="amount"><em>￥</em>{{sitem.money}}</div>
                  <div class="pay-condition" v-if="sitem.pay_min">满{{sitem.pay_min}}元使用</div>
                  <div class="pay-condition" v-else>无金额门槛</div>
                </div>
                <div class="right-wrap van-hairline--bottom">
                  <div class="name">{{sitem.name}}</div>
                  <div class="info">{{sitem.description}}</div>
                  <div class="expire">{{sitem.expire_desc}}</div>
                  <div class="more" @click.stop="showContent(sitem._id)">
                    详细信息
                    <icon :name="flag[sitem._id] ? 'up' : 'down'"></icon>
                  </div>
                </div>
              </div>
              <div class="information" v-show="flag[sitem._id]">
                <p v-html="sitem.description_new"></p>
              </div>
            </div>
          </div>
        </scroll-view>
      </van-tab>
    </van-tabs>
    <Loading :show="isShowLoading"></Loading>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { getCoupon } from '@/api'
export default {
  data () {
    return {
      isShowLoading: true,
      active: 0,
      flag: {},
      dataList: [],
      redeemCode: ''
    }
  },
  mounted () {
    this._initData()
  },
  methods: {
    ...mapActions('user', ['ASYNC_USER_COUPON_LIST']),
    async _initData () {
      const response = await getCoupon()
      if (response.success) {
        const data = response.data
        this.dataList = data.coupon_list
        this.isShowLoading = false
        this.ASYNC_USER_COUPON_LIST(data.coupon_list[0].list)
      }
    },
    showContent (item) {
      if (this.flag[item]) {
        this.$set(this.flag, item, false)
      } else {
        this.$set(this.flag, item, true)
      }
    },
    onExchange (code) {
      // 兑换优惠券
      if (code === 'rock') {
        const Id = this.createRandomId()
        this.dataList[0].list.push({
          _id: Id,
          id_number: '13402',
          name: `兑换码红包${Id}`,
          money: '1.5',
          discount: '0',
          pay_min: '',
          description_new: '兑换码专属红包',
          description: '全场通用红包',
          expire_desc: this.createExpireTime()
        })
        this.ASYNC_USER_COUPON_LIST(this.dataList[0].list)
      } else {
        this.$dialog({
          title: '兑换码',
          message: 'rock'
        })
      }
    },
    // 生成随机 id
    createRandomId () {
      let lastUuid = 0
      return new Date().getTime() + (lastUuid++ % 666)
    },
    // 生成到期时间
    createExpireTime () {
      const time = new Date()
      time.setTime(time.getTime() + 24 * 60 * 60 * 1000)
      const year = time.getFullYear()
      let month = time.getMonth() + 1
      let date = time.getDate()
      if (month < 10) {
        month = '0' + month
      }
      if (date < 10) {
        date = '0' + date
      }
      return '有效期至 ' + year + '年' + month + '月' + date + '日'
    }
  }
}
</script>

<style lang="scss" scoped>
  .coupon {
    /deep/ .van-tabs--line .van-tabs__wrap {
      height: .5rem;
    }
    /deep/ .van-tab {
      line-height: .5rem;
    }
    /deep/ .van-tab__text {
      font-size: .12rem;
    }
  }
  .tab-content {
    height: calc(100vh - 1rem);
    overflow: hidden;
  }
  .coupon-list {
    padding: .1rem;
  }
  .coupon-item {
    margin-bottom: .1rem;
    font-size: .12rem;
    border-radius: .05rem;
    background: #fff;
    overflow: hidden;
    box-shadow: 0 0 1px #ebedf0;
    &:last-of-type {
      margin-bottom: 0;
    }
    .content {
      display: flex;
      min-height: 1rem;
      &.close {
        min-height: auto;
        .left-wrap {
          padding: .15rem;
        }
        .more {
          display: none;
        }
      }
      .left-wrap {
        flex: 0 0 1.1rem;
        max-width: 1.1rem;
        padding: .3rem .15rem;
        border-radius: .05rem 0 0 .05rem;
        text-align: center;
        color: #fff;
        background: #1989FA;
        .amount {
          height: .3rem;
          line-height: .3rem;
          font-weight: bold;
          font-size: .25rem;
          em {
            font-size: .15rem;
          }
        }
        .pay-condition {
          height: .2rem;
          line-height: .2rem;
          font-size: .1rem;
        }
      }
      .right-wrap {
        flex: 1;
        position: relative;
        padding: .1rem .1rem 0;
        .name {
          height: .2rem;
          line-height: .2rem;
          font-weight: 500;
          font-size: .14rem;
        }
        .info,
        .expire {
          height: .15rem;
          line-height: .15rem;
          margin-top: .05rem;
          font-size: .09rem;
        }
      }
      .more {
        display: flex;
        justify-content: space-between;
        position: relative;
        z-index: 2;
        height: .3rem;
        line-height: .3rem;
        margin: .1rem -.1rem 0;
        padding: 0 .1rem;
        border-top: 1px dashed #eee;
        font-size: .1rem;
      }
    }
    .information {
      padding: .1rem;
      p {
        line-height: .15rem;
        font-size: .1rem;
      }
    }
  }
  .redeem-btn {
    color: #1989FA;
  }
</style>
