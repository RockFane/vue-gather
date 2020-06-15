import {
  SELECTED_GOODS_LIST,
  SELECTED_GOODS_COUNT,
  SELECTED_GOODS_PRICE,
  SINGLE_GOODS_COUNT
} from './mutation-types'

export default {
  // 选中的商品列表
  [SELECTED_GOODS_LIST] (state) {
    const selectedGoodsList = []
    const cartList = state.cartList
    Object.values(cartList).forEach((item) => {
      if (item.checked) {
        selectedGoodsList.push(cartList[item.id])
      }
    })
    return selectedGoodsList
  },
  // 选中的商品数量
  [SELECTED_GOODS_COUNT] (state) {
    let selectedGoodsCount = 0
    const cartList = state.cartList
    Object.values(cartList).forEach((item) => {
      if (item.checked) {
        selectedGoodsCount += item.num
      }
    })
    return selectedGoodsCount
  },
  // 选中的商品价格
  [SELECTED_GOODS_PRICE] (state) {
    let selectedGoodsPrice = 0
    const cartList = state.cartList
    Object.values(cartList).forEach((item) => {
      if (item.checked) {
        selectedGoodsPrice += item.num * item.price
      }
    })
    return selectedGoodsPrice
  },
  // 单个商品的数量
  [SINGLE_GOODS_COUNT] (state) {
    const singleGoodsCount = {}
    Object.values(state.cartList).forEach((item) => {
      if (item.num > 0) {
        singleGoodsCount[item.id] = item.num
      }
    })
    return singleGoodsCount
  }
}
