<template>
  <div class="fixed-wrap">
    <base-header title="我的收货地址"></base-header>
    <scroll-view class="address-list-content">
      <ul class="address-list">
        <li
          class="address-list-item van-hairline--top"
          v-for="(item, index) in shippingAddressList"
          :key="index"
          :class="{active: defaultIndex === index }"
          @click="selectItem(index)"
        >
          <div class="checked">
            <icon name="check"></icon>
          </div>
          <div class="address-info">
            <div class="address">
              <span>{{item.address}}</span>
              <span class="tag" v-if="item.tag">{{item.tag}}</span>
              <span class="tag" v-if="item.isDefault">默认</span>
            </div>
            <div class="street">{{item.street_number}}</div>
            <div class="contact">
              <div class="name">
                <span>{{item.name}}</span>
                <span>{{item.sex}}</span>
              </div>
              <div class="tel">{{item.mobile}}</div>
            </div>
          </div>
          <div class="edit-address" @click.stop="gotoPage('editAddress', item)">
            <icon name="edit"></icon>
          </div>
        </li>
      </ul>
    </scroll-view>
    <div class="add-address" @click="gotoPage('addAddress')">
      <div class="btn">
        <icon name="plus"></icon>
        添加新地址
      </div>
    </div>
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
import { mapState, mapMutations } from 'vuex'
export default {
  computed: {
    ...mapState('user', {
      shippingAddressList: 'shippingAddressList',
      defaultIndex: 'chooseShippingAddressIndex'
    })
  },
  mounted () {
    this.INIT_SHIPPING_ADDRESS()
  },
  methods: {
    ...mapMutations('user', ['INIT_SHIPPING_ADDRESS', 'CHOOSE_SHIPPING_ADDRESS_INDEX']),
    selectItem (index) {
      this.CHOOSE_SHIPPING_ADDRESS_INDEX({
        index: index
      })
      this.$router.go(-1)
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
  .address-list-content {
    height: calc(100vh - 1.1rem);
    overflow: hidden;
  }
  .address-list-item {
    display: flex;
    align-items: center;
    padding: .12rem;
    background: #fff;
    &.active {
      .checked {
        display: block;
      }
    }
    .checked {
      display: none;
      position: absolute;
      top: 0;
      left: 0;
      z-index: 2;
      border: .12rem solid transparent;
      border-top-color: #1989FA;
      border-left-color: #1989FA;
      i {
        position: absolute;
        top: -.1rem;
        left: -.1rem;
        color: #fff;
      }
    }
  }
  .address-info {
    flex: 1;
    .address {
      line-height: .25rem;
      font-size: .14rem;
      color: #333;
      .tag {
        margin-left: .06rem;
        padding: .02rem .05rem;
        border-radius: .04rem;
        font-size: .1rem;
        color: #1989FA;
        background: #E6F7FF;
        vertical-align: middle;
      }
    }
    .street {
      line-height: .15rem;
      margin-top: .02rem;
      font-size: .12rem;
    }
    .contact {
      display: flex;
      line-height: .2rem;
      margin-top: .04rem;
      font-size: .12rem;
      color: #969799;
      .tel {
        margin-left: .1rem;
      }
    }
  }
  .edit-address {
    .icon {
      font-size: .2rem;
      color: #969799;
    }
  }
  .add-address {
    position: fixed;
    bottom: 0;
    right: 0;
    left: 0;
    height: .6rem;
    text-align: center;
    color: #fff;
    .btn {
      width: 60%;
      height: .4rem;
      line-height: .4rem;
      margin: .1rem auto;
      border-radius: .2rem;
      font-size: .15rem;
      background: #1989FA;
      .icon {
        display: inline-block;
        margin-right: .04rem;
        font-weight: bold;
      }
    }
  }
</style>
