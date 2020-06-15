<template>
  <div class="mine">
    <base-header class="header" title="我的" :fixed="true" :go-back="false"></base-header>
    <!-- 我的资料 -->
    <div class="user-wrap">
      <div class="user-info" v-if="userInfo.token">
        <div class="avatar-wrap">
          <div class="avatar">
            <img v-lazy="userInfo.avatar" />
          </div>
          <div class="genders" :class="userInfo.sex === '1' ? 'male' : 'female'">
            <icon :name="userInfo.sex === '1' ? 'male' : 'female'"></icon>
          </div>
        </div>
        <div class="personal-wrap">
          <div class="name-wrap">
            <div class="name">{{userInfo.user_name}}</div>
          </div>
          <div class="pin-wrap">
            <span>ID: </span>
            <span>{{userInfo.u_id}}</span>
          </div>
        </div>
        <div class="edit-wrap" @click="gotoPage('personal')">
          <icon name="post"></icon>
        </div>
      </div>
      <div class="user-info" v-else>
        <div class="avatar-wrap">
          <div class="avatar">
            <icon name="logo" />
          </div>
        </div>
        <div class="personal-wrap">
          <div class="login-btn" @click="gotoPage('login')">立即登录 / 注册</div>
        </div>
      </div>
    </div>
    <!-- 我的订单 -->
    <div class="tool-wrap">
      <van-cell-group>
        <van-cell title="我的订单" @click="selectOrder(0)">
          <icon class="cell-icon" name="order-form" slot="icon"/>
          <icon name="right" slot="right-icon"/>
        </van-cell>
      </van-cell-group>
      <van-grid :border="false" class="grid">
        <van-grid-item v-for="(item, index) in orderList" :key="index" @click.stop="selectOrder(index + 1)">
          <icon class="icon" :name="item.icon" />
          <div class="text">{{item.name}}</div>
        </van-grid-item>
      </van-grid>
    </div>
    <!-- 常用功能 -->
    <div class="tool-wrap">
      <van-cell-group>
        <van-cell title="常用功能"></van-cell>
      </van-cell-group>
      <van-grid :border="false" class="grid">
        <van-grid-item v-for="(item, index) in toolList" :key="index" @click="selectTool(item.name)">
          <icon class="icon" :name="item.icon" />
          <div class="text">{{item.name}}</div>
        </van-grid-item>
      </van-grid>
    </div>
    <!-- 推荐商品 -->
    <div class="recommend-goods animated">
      <div class="title">猜你喜欢</div>
      <list-goods class="list" :data="recommendData"></list-goods>
    </div>
    <Loading :show="isShowLoading"></Loading>
    <!-- 子路由出口 -->
    <transition
      enter-active-class="animated faster slideInUp"
      leave-active-class="animated faster slideOutDown"
    >
      <router-view></router-view>
    </transition>
  </div>
</template>

<script>
import { mapState } from 'vuex'
import ListGoods from '@/components/listGoods/ListGoods'
import { getRecommend } from '@/api'
export default {
  components: {
    ListGoods
  },
  data () {
    return {
      recommendData: [],
      isShowLoading: true,
      orderList: [
        {
          name: '待支付',
          icon: 'pay'
        },
        {
          name: '待发货',
          icon: 'send'
        },
        {
          name: '待收货',
          icon: 'deliver'
        },
        {
          name: '待评价',
          icon: 'comment'
        }
      ],
      toolList: [
        {
          name: '优惠券',
          icon: 'ticket'
        },
        {
          name: '收货地址',
          icon: 'addressbook'
        },
        {
          name: '意见反馈',
          icon: 'feedback'
        },
        {
          name: '联系客服',
          icon: 'service'
        },
        {
          name: '促销商品',
          icon: 'hot'
        }
      ]
    }
  },
  computed: {
    ...mapState('user', [
      'userInfo'
    ])
  },
  created () {
    this._initData()
  },
  methods: {
    selectTool (name) {
      switch (name) {
        case '优惠券':
          this.gotoPage('myCoupon')
          break
        case '收货地址':
          this.gotoPage('addressList')
          break
        case '意见反馈':
          this.$toast('意见反馈')
          break
        case '联系客服':
          this.$toast('联系客服')
          break
        case '促销商品':
          this.gotoPage('saleGoods')
          break
      }
    },
    selectOrder (index) {
      this.gotoPage('myOrder', {
        active: index
      })
    },
    gotoPage (name, params) {
      this.$router.push({
        name: name,
        params: params
      })
    },
    async _initData () {
      const response = await getRecommend('mine')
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
  .mine {
    position: relative;
    min-height: 100%;
    padding: .5rem .1rem .5rem;
    background: #f5f5f5;
    &::before {
      content: '';
      position: absolute;
      top: 0;
      right: 0;
      left: 0;
      height: 1.2rem;
      background: #1989FA;
    }
  }
  .header {
    color: #fff;
    background: #1989FA;
    &.fixed {
      box-shadow: none;
    }
    .left-text {
      font-size: .18rem;
    }
    .icon {
      font-size: .16rem;
    }
  }
  .user-wrap {
    position: relative;
    height: 1rem;
    padding: .1rem;
    margin-top: .1rem;
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
  }
  .tool-wrap {
    margin-top: .1rem;
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
    .grid {
      .icon {
        display: block;
        font-size: .25rem;
      }
      .text {
        margin-top: .05rem;
        font-size: .1rem;
      }
    }
  }
  .user-info {
    display: flex;
  }
  .avatar-wrap {
    flex: 0 0 .8rem;
    position: relative;
    .avatar {
      height: .8rem;
      border-radius: 50%;
      background: #fff;
      overflow: hidden;
      box-shadow: 0 0 5px rgba(#000, .1);
      img {
        display: block;
        width: 100%;
      }
      .icon {
        line-height: .8rem;
        font-size: .6rem;
        text-align: center;
      }
    }
    .genders {
      display: flex;
      justify-content: center;
      align-items: center;
      position: absolute;
      bottom: 0;
      right: 0;
      width: .25rem;
      height: .25rem;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 0 5px rgba(#000, .1);
      &.male {
        background: #3CABF0;
      }
      &.female {
        background: #FE2A65;
      }
      .icon {
        display: block;
        font-weight: bold;
        font-size: .12rem;
        color: #fff;
      }
    }
  }
  .personal-wrap {
    flex: 1;
    margin-left: .2rem;
    padding: .15rem 0;
    .name-wrap {
      line-height: .3rem;
      font-size: .18rem;
    }
    .pin-wrap {
      line-height: .2rem;
      font-size: .14rem;
      color: #9D9D9D;
    }
    .login-btn {
      line-height: .5rem;
      font-size: .16rem;
    }
  }
  .edit-wrap {
    line-height: .8rem;
    .icon {
      font-size: .2rem;
      color: #1989FA;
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
