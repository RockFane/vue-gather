import {
  USER_INFO,
  USER_COUPON_LIST
} from './mutation-types'

export default {
  ASYNC_USER_INFO ({ commit }, userInfo) {
    commit(USER_INFO, {
      userInfo
    })
  },
  ASYNC_USER_COUPON_LIST ({ commit }, couponList) {
    commit(USER_COUPON_LIST, {
      couponList
    })
  }
}
