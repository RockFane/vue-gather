<template>
  <div class="fixed-wrap order">
    <base-header title="我的订单"></base-header>
    <van-tabs
      v-model="active"
      :line-height="2"
      color="#17A1FF"
      swipe-threshold="5"
      sticky
      swipeable
      animated
      :lazy-render="false"
    >
      <van-tab v-for="(item, index) in orderList" :key="index">
        <div class="tab-title" slot="title">
          <p>{{item.name}}</p>
        </div>
        <scroll-view :data="item.children" class="tab-content">
          <ul class="list">
            <li v-for="(citem, cindex) in item.children" :key="cindex">{{citem.name}}</li>
          </ul>
        </scroll-view>
      </van-tab>
    </van-tabs>
  </div>
</template>

<script>
export default {
  data () {
    return {
      active: this.$route.params.active,
      orderList: [
        {
          name: '全部订单',
          children: [
            {
              name: '订单一'
            },
            {
              name: '订单二'
            },
            {
              name: '订单三'
            },
            {
              name: '订单四'
            }
          ]
        },
        {
          name: '待支付',
          children: [
            {
              name: '订单一'
            }
          ]
        },
        {
          name: '待发货',
          children: [
            {
              name: '订单一'
            },
            {
              name: '订单二'
            }
          ]
        },
        {
          name: '待收货'
        },
        {
          name: '待评价',
          children: [
            {
              name: '订单一'
            },
            {
              name: '订单二'
            },
            {
              name: '订单三'
            },
            {
              name: '订单四'
            }
          ]
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
  .list {
    li {
      line-height: .5rem;
      margin-top: .1rem;
      text-align: center;
      background: #fff;
    }
  }
</style>
