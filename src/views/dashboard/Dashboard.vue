<template>
  <div class="dashboard">
    <keep-alive>
      <router-view v-if="$route.meta.keepAlive"></router-view>
    </keep-alive>
    <transition
      enter-active-class="animated faster fadeIn"
      leave-active-class="animated faster fadeOut"
    >
      <router-view v-if="!$route.meta.keepAlive"></router-view>
    </transition>
    <van-tabbar v-if="$route.meta.tabbar" v-model="active" active-color="#1989FA" inactive-color="#000" :safe-area-inset-bottom="true" :border="false" z-index="5" @change="tabClick">
      <van-tabbar-item
        v-for="(item, index) in tabbars"
        :key="index"
        :info="item.name === 'cart' && cartTotalCount != 0 ? cartTotalCount : ''"
      >
        <icon slot="icon" slot-scope="props" :name="props.active ? item.active : item.inactive"></icon>
        <span>{{item.title}}</span>
      </van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script>
import { mapState, mapMutations } from 'vuex'
export default {
  data () {
    return {
      active: 0,
      tabbars: [
        {
          name: 'home',
          title: '首页',
          inactive: 'home',
          active: 'home-fill'
        },
        {
          name: 'category',
          title: '分类',
          inactive: 'category',
          active: 'category-fill'
        },
        {
          name: 'cart',
          title: '购物车',
          inactive: 'cart',
          active: 'cart-fill'
        },
        {
          name: 'mine',
          title: '我的',
          inactive: 'mine',
          active: 'mine-fill'
        }
      ]
    }
  },
  created () {
    this.tabbarSelected(this.$route.name)
    this.INIT_USER_INFO()
    this.INIT_CART()
    this.INIT_SHIPPING_ADDRESS()
    this.INIT_USER_COUPON_LIST()
  },
  computed: {
    ...mapState('cart', [
      'cartList'
    ]),
    cartTotalCount () {
      let allGoodsCount = 0
      Object.values(this.cartList).forEach((item) => {
        if (item.num) {
          allGoodsCount += item.num
        }
      })
      return allGoodsCount
    }
  },
  watch: {
    $route: {
      handler (val) {
        this.tabbarSelected(val.name)
      }
    }
  },
  methods: {
    ...mapMutations('user', ['INIT_USER_INFO', 'INIT_SHIPPING_ADDRESS', 'INIT_USER_COUPON_LIST']),
    ...mapMutations('cart', ['INIT_CART']),
    tabClick (index) {
      this.$router.push(this.tabbars[index].name)
    },
    tabbarSelected (name) {
      const tabbars = {
        home: 0,
        category: 1,
        cart: 2,
        mine: 3
      }
      this.active = tabbars[name]
    }
  }
}
</script>

<style lang="scss" scoped>
  .dashboard {
    position: relative;
    height: 100%;
  }
  .van-tabbar {
    box-shadow: .05rem 0 .2rem rgba(0, 0, 0, .12);
  }
</style>
