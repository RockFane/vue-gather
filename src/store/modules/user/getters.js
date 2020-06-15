import {
  USER_SEX,
  CHOOSE_SHIPPING_ADDRESS_INFO,
  CHOOSE_COUPON_INFO
} from './mutation-types'

export default {
  // 用户性别
  [USER_SEX] (state) {
    if (state.userInfo.sex === '1') {
      return '男'
    } else {
      return '女'
    }
  },
  // 收货地址信息
  [CHOOSE_SHIPPING_ADDRESS_INFO] (state) {
    const chooseShippingAddressInfo = state.shippingAddressList[state.chooseShippingAddressIndex]
    return chooseShippingAddressInfo
  },
  // 优惠券信息
  [CHOOSE_COUPON_INFO] (state) {
    const chooseCouponInfo = state.couponList[state.chooseCouponIndex]
    return chooseCouponInfo
  }
}
