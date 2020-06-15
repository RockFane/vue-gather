import Vue from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'

// 引入 base.scss
import '@/styles/base.scss'
// 引入 rem
import '@/utils/rem'
// 引入 Vant
import '@/plugins/vant'
// 引入 Vue-awesome-swiper
import '@/plugins/vue-awesome-swiper'
// 引入 Vue-waterfall2
import '@/plugins/waterfall'
// 引入 animate
import '@/plugins/animate'
// 引入 filters
import * as filters from './filters'
// 引入全局组件 Icon, ScrollView
import Icon from '@/components/icon/Icon'
import ScrollView from '@/components/scrollView/ScrollView'
import BaseHeader from '@/components/header/Header'
import Loading from '@/components/loading/Loading'

// 注册全局 filters
Object.keys(filters).forEach(key => {
  Vue.filter(key, filters[key])
})
// 注册全局组件 Icon, ScrollView
Vue.component('Icon', Icon)
Vue.component('ScrollView', ScrollView)
Vue.component('BaseHeader', BaseHeader)
Vue.component('Loading', Loading)

Vue.config.productionTip = false

router.beforeEach((to, from, next) => {
  if (to.meta.requireAuth) {
    if (store.state.user.userInfo.token) {
      next()
    } else {
      next({
        path: '/login'
      })
    }
  } else {
    next()
  }
})

new Vue({
  router,
  store,
  render: h => h(App)
}).$mount('#app')
