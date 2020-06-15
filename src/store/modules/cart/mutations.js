import {
  INIT_CART,
  ADD_GOODS,
  REDUCE_GOODS,
  SELECT_SINGLE_GOODS,
  SELECT_ALL_GOODS,
  DELETE_SELECTED_GOODS
} from './mutation-types'
import {
  setLocalStorage,
  getLocalStorage
} from '@/utils/storage'

export default {
  // 初始化购物车
  [INIT_CART] (state) {
    const cartList = getLocalStorage('CART_LIST')
    if (cartList) {
      state.cartList = {
        ...cartList
      }
    }
  },
  // 添加商品
  [ADD_GOODS] (state, {
    goodsId,
    goodsImage,
    goodsName,
    goodsSpec,
    goodsPrice
  }) {
    const cartList = state.cartList
    // 如果有该商品, 商品数量增加
    if (cartList[goodsId]) {
      cartList[goodsId].num++
    } else {
      // 如果没有该商品, 添加商品初始化数据到购物车列表
      cartList[goodsId] = {
        num: 1,
        id: goodsId,
        image: goodsImage,
        name: goodsName,
        spec: goodsSpec,
        price: goodsPrice,
        checked: true
      }
    }
    // 更新 Vuex 数据
    state.cartList = {
      ...cartList
    }
    // 更新 本地缓存 数据
    setLocalStorage('CART_LIST', state.cartList)
  },
  // 减少商品
  [REDUCE_GOODS] (state, {
    goodsId
  }) {
    const cartList = state.cartList
    const goods = cartList[goodsId]
    // 如果有该商品
    if (goods) {
      // 商品数量大于0, 商品数量减少
      if (goods.num > 0) {
        goods.num--
      }
      // 商品数量等于0, 删除商品
      if (goods.num === 0) {
        delete cartList[goodsId]
      }
      // 更新 Vuex 数据
      state.cartList = {
        ...cartList
      }
      // 更新 本地缓存 数据
      setLocalStorage('CART_LIST', state.cartList)
    }
  },
  // 单选商品
  [SELECT_SINGLE_GOODS] (state, {
    goodsId
  }) {
    const cartList = state.cartList
    const goods = cartList[goodsId]
    if (goods) {
      // 判断商品是否选中状态
      if (goods.checked) {
        goods.checked = false
      } else {
        goods.checked = true
      }
      // 更新 Vuex 数据
      state.cartList = {
        ...cartList
      }
      // 更新 本地缓存 数据
      setLocalStorage('CART_LIST', state.cartList)
    }
  },
  // 全选商品
  [SELECT_ALL_GOODS] (state, {
    isCheckedAll
  }) {
    // isCheckedAll = true 反选 = false 全选
    const cartList = state.cartList
    Object.values(cartList).forEach((item) => {
      item.checked = !isCheckedAll
    })
    // 更新 Vuex 数据
    state.cartList = {
      ...cartList
    }
    // 更新 本地缓存 数据
    setLocalStorage('CART_LIST', state.cartList)
  },
  // 删除选中的商品
  [DELETE_SELECTED_GOODS] (state) {
    const cartList = state.cartList
    Object.values(cartList).forEach((item) => {
      if (item.checked) {
        delete cartList[item.id]
      }
    })
    // 更新 Vuex 数据
    state.cartList = {
      ...cartList
    }
    // 更新 本地缓存 数据
    setLocalStorage('CART_LIST', state.cartList)
  }
}
