import request from './request'

const baseURL = 'https://mock.fangjiesong.top/mock/5e3c198489c5ca193ab8afcc/Api'

// 首页数据
export const getHomeData = () => {
  return request(baseURL + '/homeApi/homePage')
}
// 分类标题数据
export const getCategoryData = () => {
  return request(baseURL + '/categoryPage')
}
// 分类商品数据
export const getCategoryDetailData = (params) => {
  return request(baseURL + '/categoryDetail/' + params)
}
// 推荐商品
export const getRecommend = (params) => {
  return request(baseURL + '/order/getRecommend/' + params)
}
// 促销商品
export const getSaleGoods = (params) => {
  return request(baseURL + '/saleGoods/' + params)
}
// 时间选择器数据
export const getTimeSelect = () => {
  return request(baseURL + '/order/timeSelect')
}
// 优惠券数据
export const getCoupon = () => {
  return request(baseURL + '/mine/coupon')
}
// 获取手机登陆验证码
export const getSmsSendCode = (phone) => {
  return request(baseURL + '/sms/send', {
    phone
  }, 'POST')
}
// 手机验证码登陆
export const smsSendLogin = (phone, captcha) => {
  return request(baseURL + '/login', {
    phone,
    captcha
  }, 'POST')
}
