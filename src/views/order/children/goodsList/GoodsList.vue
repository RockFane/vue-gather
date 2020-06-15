<template>
  <div class="fixed-wrap">
    <base-header title="商品清单"></base-header>
    <div class="table">
      <div class="cell">
        <div class="title">
          <p>商品</p>
          <p>共{{selectedGoodsCount}}件</p>
        </div>
      </div>
      <div class="item" v-for="(item, index) in selectedGoodsList" :key="index">
        <div class="image">
          <img :src="item.image" alt />
        </div>
        <div class="content">
          <div class="cell">
            <div class="value">
              <p class="van-ellipsis">{{item.name}}</p>
              <p>{{item.num * item.price | moneyFormat}}</p>
            </div>
          </div>
          <div class="cell">
            <div class="value">
              <p>单价: {{item.price | moneyFormat}} 数量: {{item.num}}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  computed: {
    ...mapGetters('cart', {
      selectedGoodsList: 'SELECTED_GOODS_LIST',
      selectedGoodsCount: 'SELECTED_GOODS_COUNT',
      selectedGoodsPrice: 'SELECTED_GOODS_PRICE'
    })
  }
}
</script>

<style lang="scss" scoped>
  .table {
    height: calc(100vh - .5rem);
    padding-top: .1rem;
    overflow-y: auto;
  }
  .cell {
    & + .cell {
      .value {
        color: #999;
      }
    }
    .title {
      display: flex;
      padding: 0 .1rem;
      border-bottom: 1px solid #eee;
      background: #fff;
      p {
        flex: 1;
        line-height: .5rem;
        &:last-of-type {
          text-align: right;
        }
      }
    }
    .value {
      display: flex;
      p {
        flex: 2;
        max-width: 2rem;
        line-height: .3rem;
        &:nth-of-type(2) {
          flex: 1;
          text-align: right;
        }
      }
    }
  }
  .item {
    display: flex;
    padding: .1rem;
    border-bottom: 1px solid #eee;
    background: #fff;
    .image {
      width: .5rem;
      height: .5rem;
      img {
        width: 100%;
      }
    }
    .content {
      flex: 1;
      margin-left: .1rem;
    }
    .name {
      height: .3rem;
      line-height: .3rem;
    }
    .price-wrap {
      display: flex;
      justify-content: space-between;
      margin-top: .2rem;
      .price {
        line-height: .2rem;
        color: #f23030;
      }
    }
  }
</style>
