import Vue from 'vue'

import {
  Swipe,
  SwipeItem,
  Tab,
  Tabs,
  Tabbar,
  TabbarItem,
  GoodsAction,
  GoodsActionIcon,
  GoodsActionButton,
  Checkbox,
  CheckboxGroup,
  Grid,
  GridItem,
  Popup,
  Toast,
  Dialog,
  CountDown,
  DatetimePicker,
  NavBar,
  Form,
  Field,
  Button,
  SubmitBar,
  Cell,
  CellGroup,
  Radio,
  RadioGroup,
  Switch,
  Overlay,
  Lazyload
} from 'vant'

// Swipe 轮播
Vue.use(Swipe).use(SwipeItem)
// Tab 标签页
Vue.use(Tab).use(Tabs)
// Tabbar 标签栏
Vue.use(Tabbar).use(TabbarItem)
// GoodsAction 商品导航
Vue.use(GoodsAction).use(GoodsActionIcon).use(GoodsActionButton)
// Checkbox 复选框
Vue.use(Checkbox).use(CheckboxGroup)
// Grid 宫格
Vue.use(Grid).use(GridItem)
// Popup 弹出层
Vue.use(Popup)
// Toast 轻提示
Vue.use(Toast)
// Dialog 弹出框
Vue.use(Dialog)
// CountDown 倒计时
Vue.use(CountDown)
// DatetimePicker 时间选择
Vue.use(DatetimePicker)
// NavBar 导航栏
Vue.use(NavBar)
// Form 表单
Vue.use(Form)
// Field 输入框
Vue.use(Field)
// Button 按钮
Vue.use(Button)
// SubmitBar 提交订单栏
Vue.use(SubmitBar)
// Cell 单元格
Vue.use(Cell).use(CellGroup)
// Radio 单选框
Vue.use(Radio).use(RadioGroup)
// Switch 开关
Vue.use(Switch)
// Overlay 遮罩层
Vue.use(Overlay)
// Lazyload 图片懒加载
Vue.use(Lazyload, {
  loading: 'http://img.fangjiesong.top/logo.png'
})
