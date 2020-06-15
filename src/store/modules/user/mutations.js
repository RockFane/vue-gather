import {
  USER_INFO,
  INIT_USER_INFO,
  USER_ADDRESS,
  CHANGE_USER_NIKENAME,
  CHANGE_USER_SEX,
  CHANGE_USER_BIRTHDAY,
  LOGIN_OUT,
  INIT_SHIPPING_ADDRESS,
  ADD_SHIPPING_ADDRESS,
  EDIT_SHIPPING_ADDRESS,
  DELETE_SHIPPING_ADDRESS,
  CHOOSE_SHIPPING_ADDRESS_INDEX,
  DEFAULT_SHIPPING_ADDRESS,
  USER_COUPON_LIST,
  INIT_USER_COUPON_LIST,
  CHOOSE_COUPON_INDEX,
  ADD_ORDER_REMARKS
} from './mutation-types'
import {
  setLocalStorage,
  getLocalStorage,
  removeLocalStorage
} from '@/utils/storage'

export default {
  // 用户信息
  [USER_INFO] (state, {
    userInfo
  }) {
    state.userInfo = userInfo
    setLocalStorage('USER_INFO', state.userInfo)
  },
  // 初始化用户信息
  [INIT_USER_INFO] (state) {
    const userInfo = getLocalStorage('USER_INFO')
    if (userInfo) {
      state.userInfo = userInfo
    }
  },
  // 修改用户昵称
  [CHANGE_USER_NIKENAME] (state, {
    nikeName
  }) {
    const userInfo = state.userInfo
    Object.keys(userInfo).forEach((item) => {
      if (item === 'user_name') {
        userInfo.user_name = nikeName
      }
    })
    state.userInfo = {
      ...userInfo
    }
    setLocalStorage('USER_INFO', state.userInfo)
  },
  // 修改用户性别
  [CHANGE_USER_SEX] (state, {
    sex
  }) {
    const userInfo = state.userInfo
    Object.keys(userInfo).forEach((item) => {
      if (item === 'sex') {
        userInfo.sex = sex
      }
    })
    state.userInfo = {
      ...userInfo
    }
    setLocalStorage('USER_INFO', state.userInfo)
  },
  // 修改用户生日
  [CHANGE_USER_BIRTHDAY] (state, {
    birthday
  }) {
    const userInfo = state.userInfo
    Object.keys(userInfo).forEach((item) => {
      if (item === 'birthday') {
        userInfo.birthday = birthday
      }
    })
    state.userInfo = {
      ...userInfo
    }
    setLocalStorage('USER_INFO', state.userInfo)
  },
  // 用户地址
  [USER_ADDRESS] (state, {
    address
  }) {
    state.userAddress = address
    setLocalStorage('USER_ADDRESS', state.userAddress)
  },
  // 退出登录
  [LOGIN_OUT] (state) {
    state.userInfo = {}
    state.shippingAddressList = []
    state.chooseShippingAddressIndex = null
    state.shippingAddressList = []
    removeLocalStorage('USER_INFO')
    removeLocalStorage('CART_LIST')
    removeLocalStorage('SHIPPING_ADDRESS_LIST')
    removeLocalStorage('CHOOSE_SHIPPING_ADDRESS_INDEX')
  },
  // 初始化收货地址
  [INIT_SHIPPING_ADDRESS] (state) {
    const shippingAddressList = getLocalStorage('SHIPPING_ADDRESS_LIST')
    const chooseShippingAddressIndex = getLocalStorage('CHOOSE_SHIPPING_ADDRESS_INDEX')
    if (shippingAddressList) {
      state.shippingAddressList = shippingAddressList
    }
    if (chooseShippingAddressIndex > -1) {
      state.chooseShippingAddressIndex = chooseShippingAddressIndex
    }
  },
  // 添加收货地址
  [ADD_SHIPPING_ADDRESS] (state, {
    content
  }) {
    // 初始化选择的收货地址索引
    if (state.chooseShippingAddressIndex === null) {
      state.chooseShippingAddressIndex = 0
    }
    // 收货地址为空时, 第一个为默认地址
    if (state.shippingAddressList.length === 0) {
      content.isDefault = true
    }
    state.shippingAddressList = [...state.shippingAddressList, content]
    setLocalStorage('SHIPPING_ADDRESS_LIST', state.shippingAddressList)
    setLocalStorage('CHOOSE_SHIPPING_ADDRESS_INDEX', state.chooseShippingAddressIndex)
  },
  // 修改收货地址
  [EDIT_SHIPPING_ADDRESS] (state, {
    content
  }) {
    const index = state.shippingAddressList.findIndex(item => item.id === content.id)
    state.shippingAddressList.splice(index, 1, content)
    setLocalStorage('SHIPPING_ADDRESS_LIST', state.shippingAddressList)
  },
  // 删除收货地址
  [DELETE_SHIPPING_ADDRESS] (state, {
    id
  }) {
    state.shippingAddressList = state.shippingAddressList.filter(item => {
      return item.id !== id
    })
    setLocalStorage('SHIPPING_ADDRESS_LIST', state.shippingAddressList)
  },
  // 收货地址下标
  [CHOOSE_SHIPPING_ADDRESS_INDEX] (state, {
    index
  }) {
    state.chooseShippingAddressIndex = index
    setLocalStorage('CHOOSE_SHIPPING_ADDRESS_INDEX', state.chooseShippingAddressIndex)
  },
  // 默认收货地址
  [DEFAULT_SHIPPING_ADDRESS] (state, {
    id
  }) {
    const shippingAddressList = state.shippingAddressList
    shippingAddressList.forEach((item, index) => {
      item.isDefault = false // 将数组中所有的默认地址设为 false
      if (item.id === id) { // 根据 id 设置默认地址为 true
        item.isDefault = true
        state.chooseShippingAddressIndex = index // 储存默认地址下标
      }
    })
    setLocalStorage('SHIPPING_ADDRESS_LIST', state.shippingAddressList)
    setLocalStorage('CHOOSE_SHIPPING_ADDRESS_INDEX', state.chooseShippingAddressIndex)
  },
  // 优惠券
  [USER_COUPON_LIST] (state, {
    couponList
  }) {
    state.couponList = couponList
    setLocalStorage('USER_COUPON_LIST', state.couponList)
  },
  // 初始化优惠券
  [INIT_USER_COUPON_LIST] (state) {
    const couponList = getLocalStorage('USER_COUPON_LIST')
    const chooseCouponIndex = getLocalStorage('CHOOSE_COUPON_INDEX')
    if (couponList) {
      state.couponList = couponList
    }
    if (chooseCouponIndex) {
      state.chooseCouponIndex = chooseCouponIndex
    }
  },
  // 优惠券下标
  [CHOOSE_COUPON_INDEX] (state, {
    index
  }) {
    state.chooseCouponIndex = index
    setLocalStorage('CHOOSE_COUPON_INDEX', state.chooseCouponIndex)
  },
  // 添加备注
  [ADD_ORDER_REMARKS] (state, {
    values
  }) {
    state.orderRemarks = values
  }
}
