<template>
  <div class="fixed-wrap coupon">
    <base-header title="使用优惠券" :fixed="true"></base-header>
    <div class="coupon-list" >
      <div
        class="coupon-item"
        v-for="(item, index) in couponList"
        :key="index"
        @click="selectCoupon(item, index)"
      >
        <div class="content" :class="{close: item.description_new === ''}">
          <div class="left-wrap">
            <div class="amount"><em>￥</em>{{item.money}}</div>
            <div class="pay-condition" v-if="item.pay_min">满{{item.pay_min}}元使用</div>
            <div class="pay-condition" v-else>无金额门槛</div>
          </div>
          <div class="right-wrap van-hairline--bottom">
            <div class="name">{{item.name}}</div>
            <div class="info">{{item.description}}</div>
            <div class="expire">{{item.expire_desc}}</div>
            <div class="more" @click.stop="showContent(item._id)">
              详细信息
              <icon :name="flag[item._id] ? 'up' : 'down'"></icon>
            </div>
          </div>
        </div>
        <div class="select" v-show="chooseCouponIndex === index">
          <icon name="check"></icon>
        </div>
        <div class="information" v-show="flag[item._id]">
          <p v-html="item.description_new"></p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
export default {
  data () {
    return {
      flag: {}
    }
  },
  computed: {
    ...mapState('user', ['couponList', 'chooseCouponIndex'])
  },
  methods: {
    ...mapMutations('user', ['CHOOSE_COUPON_INDEX']),
    selectCoupon (item, index) {
      this.CHOOSE_COUPON_INDEX({
        index: index
      })
      this.$router.go(-1)
    },
    showContent (item) {
      if (this.flag[item]) {
        this.$set(this.flag, item, false)
      } else {
        this.$set(this.flag, item, true)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
  .coupon {
    padding-top: .5rem;
    overflow-y: auto;
  }
  .coupon-list {
    padding: .1rem;
  }
  .coupon-item {
    position: relative;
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
        height: .3rem;
        line-height: .3rem;
        margin: .1rem -.1rem 0;
        padding: 0 .1rem;
        border-top: 1px dashed #eee;
        font-size: .1rem;
      }
    }
    .select {
      position: absolute;
      top: .3rem;
      right: .1rem;
      width: .2rem;
      height: .2rem;
      line-height: .2rem;
      border-radius: 50%;
      text-align: center;
      color: #fff;
      background: #1989FA;
      .icon {
        font-size: .14rem;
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
</style>
