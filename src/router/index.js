import Vue from 'vue'
import VueRouter from 'vue-router'
import Dashboard from '@/views/dashboard/Dashboard'

// 首页
const Home = () => import('@/views/home/Home')
// 分类
const Category = () => import('@/views/category/Category')
// 购物车
const Cart = () => import('@/views/cart/Cart')
// 我的
const Mine = () => import('@/views/mine/Mine')
/**
 * 我的子组件
 * -> Personal 个人资料
 *    -> ChangeNickName 修改昵称
 *    -> ChangeGenders 修改性别
 * -> myOrder 我的订单
 * -> myCoupon 优惠券
 * -> saleGoods 促销商品
 **/
const Personal = () => import('@/views/mine/children/personal/Personal')
const ChangeNickName = () => import('@/views/mine/children/personal/children/ChangeNickName')
const ChangeGenders = () => import('@/views/mine/children/personal/children/ChangeGenders')
const MyOrder = () => import('@/views/mine/children/order/Order')
const MyCoupon = () => import('@/views/mine/children/coupon/Coupon')
const SaleGoods = () => import('@/views/mine/children/saleGoods/SaleGoods')
// 订单
const Order = () => import('@/views/order/Order')
/**
 * 订单子组件
 * -> AddressList 地址列表
 *    -> AddAddress 添加地址
 *    -> EditAddress 修改地址
 * -> OrderGoodsList 商品清单
 * -> OrderCoupon 使用优惠券
 * -> OrderRemarks 填写备注
 **/
const AddressList = () => import('@/views/order/children/addressList/AddressList')
const AddAddress = () => import('@/views/order/children/addressList/children/addAddress/AddAddress')
const EditAddress = () => import('@/views/order/children/addressList/children/editAddress/EditAddress')
const OrderGoodsList = () => import('@/views/order/children/goodsList/GoodsList')
const OrderCoupon = () => import('@/views/order/children/coupon/Coupon')
const OrderRemarks = () => import('@/views/order/children/remarks/Remarks')
// 商品详情页
const GoodsDetail = () => import('@/components/goodsDetail/GoodsDetail')
// 地图
const Map = () => import('@/components/map/Map')
// 404页面
const Login = () => import('@/views/login/Login')
// 404页面
const Error = () => import('@/components/error/Error')

// 连续点击多次路由报错解决方法
const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push (location) {
  return originalPush.call(this, location).catch(err => err)
}

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: Dashboard,
    redirect: '/dashboard/home',
    children: [
      // 首页
      {
        path: 'home',
        name: 'home',
        component: Home,
        meta: {
          tabbar: true,
          keepAlive: true
        }
      },
      // 分类
      {
        path: 'category',
        name: 'category',
        component: Category,
        meta: {
          tabbar: true,
          keepAlive: true
        }
      },
      // 购物车
      {
        path: 'cart',
        name: 'cart',
        component: Cart,
        meta: {
          tabbar: true,
          keepAlive: true
        }
      },
      // 我的
      {
        path: 'mine',
        name: 'mine',
        component: Mine,
        meta: {
          tabbar: true
        },
        children: [
          // 个人资料
          {
            path: 'personal',
            name: 'personal',
            component: Personal,
            meta: {
              requireAuth: true
            },
            children: [
              // 修改昵称
              {
                path: 'changeNickName',
                name: 'changeNickName',
                component: ChangeNickName,
                meta: {
                  requireAuth: true
                }
              },
              // 修改性别
              {
                path: 'changeGenders',
                name: 'changeGenders',
                component: ChangeGenders,
                meta: {
                  requireAuth: true
                }
              }
            ]
          },
          // 我的订单
          {
            path: 'myOrder',
            name: 'myOrder',
            component: MyOrder,
            meta: {
              requireAuth: true
            }
          },
          // 优惠券
          {
            path: 'myCoupon',
            name: 'myCoupon',
            component: MyCoupon,
            meta: {
              requireAuth: true
            }
          },
          // 促销商品
          {
            path: 'saleGoods',
            name: 'saleGoods',
            component: SaleGoods,
            meta: {
              keepAlive: true
            }
          }
        ]
      },
      // 订单
      {
        path: 'order',
        name: 'order',
        component: Order,
        meta: {
          tabbar: false,
          keepAlive: true,
          requireAuth: true
        },
        children: [
          // 地址列表
          {
            path: 'addressList',
            name: 'addressList',
            component: AddressList,
            meta: {
              keepAlive: true,
              requireAuth: true
            },
            children: [
              // 添加地址
              {
                path: 'addAddress',
                name: 'addAddress',
                component: AddAddress,
                meta: {
                  keepAlive: true,
                  requireAuth: true
                }
              },
              // 修改地址
              {
                path: 'editAddress',
                name: 'editAddress',
                component: EditAddress,
                meta: {
                  keepAlive: true,
                  requireAuth: true
                }
              }
            ]
          },
          // 商品清单
          {
            path: 'orderGoodsList',
            name: 'orderGoodsList',
            component: OrderGoodsList,
            meta: {
              requireAuth: true
            }
          },
          // 使用优惠券
          {
            path: 'orderCoupon',
            name: 'orderCoupon',
            component: OrderCoupon,
            meta: {
              requireAuth: true
            }
          },
          // 填写备注
          {
            path: 'orderRemarks',
            name: 'orderRemarks',
            component: OrderRemarks,
            meta: {
              requireAuth: true
            }
          }
        ]
      },
      // 商品详情页
      {
        path: 'goodsDetail',
        name: 'goodsDetail',
        component: GoodsDetail
      },
      // 地图
      {
        path: 'map',
        name: 'map',
        component: Map
      }
    ]
  },
  {
    path: '/login',
    name: 'login',
    component: Login
  },
  {
    path: '/404',
    component: Error
  },
  {
    path: '*',
    redirect: '/404'
  }
]

const router = new VueRouter({
  routes,
  scrollBehavior (to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return {
        x: 0,
        y: 0
      }
    }
  }
})

export default router
