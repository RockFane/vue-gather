<template>
  <div class="fixed-wrap personal">
    <base-header title="个人资料" :fixed="true"></base-header>
    <!-- 个人资料 -->
    <van-cell-group class="personal-content" :border="false">
      <van-cell class="avatar-wrap" title="头像">
        <div class="avatar-content" slot="right-icon">
          <div class="avatar">
            <img v-lazy="userInfo.avatar" />
          </div>
        </div>
      </van-cell>
      <van-cell title="昵称" is-link :value="userInfo.user_name" @click="gotoPage('changeNickName')"></van-cell>
      <van-cell title="性别" is-link :value="userSex" @click="gotoPage('changeGenders')"></van-cell>
      <van-cell title="生日" is-link :value="userInfo.birthday" @click="showPopup()"></van-cell>
      <van-cell title="手机号" :value="userInfo.phone" />
    </van-cell-group>
    <!-- 修改生日 -->
    <van-popup v-model="date" position="bottom">
      <van-datetime-picker
        v-model="currentDate"
        type="date"
        :formatter="formatter"
        :min-date="minDate"
        :max-date="maxDate"
        @confirm="confirm"
        @cancel="cancel"
      />
    </van-popup>
    <!-- 退出登录 -->
    <van-button class="logout" type="info" size="large" round block @click="logout">退出登录</van-button>
    <!-- 子路由出口 -->
    <transition
      enter-active-class="animated faster slideInRight"
      leave-active-class="animated faster slideOutRight"
    >
      <router-view></router-view>
    </transition>
  </div>
</template>

<script>
import { mapState, mapMutations, mapGetters } from 'vuex'
import Moment from 'moment' // 时间格式化插件
export default {
  data () {
    return {
      date: false, // 日期选择器
      minDate: new Date(1980, 1, 1), // 日期选择器最小时间
      maxDate: new Date(), // 日期选择器最大时间
      currentDate: new Date()
    }
  },
  computed: {
    ...mapState('user', ['userInfo']),
    ...mapGetters('user', {
      userSex: 'USER_SEX'
    })
  },
  methods: {
    ...mapMutations('user', ['LOGIN_OUT', 'CHANGE_USER_BIRTHDAY']),
    // 显示性别选择器或时间选择器
    showPopup () {
      this.date = true
    },
    // 修改用户生日
    confirm (val) {
      const birthday = Moment(val).format('YYYY年MM月DD日')
      this.CHANGE_USER_BIRTHDAY({
        birthday: birthday
      })
      this.date = false
      this.$toast('生日信息修改成功')
    },
    // 关闭时间选择器
    cancel () {
      this.date = false
    },
    // 格式化日期选择器的日期格式
    formatter (type, val) {
      if (type === 'year') {
        return `${val}年`
      } else if (type === 'month') {
        return `${val}月`
      } else if (type === 'day') {
        return `${val}日`
      }
      return val
    },
    // 路由跳转
    gotoPage (name) {
      this.$router.push({
        name: name
      })
    },
    // 退出登录
    logout () {
      const self = this
      this.$dialog.confirm({
        message: '确定要退出登录吗?'
      }).then(() => {
        self.LOGIN_OUT()
        self.$router.go(-1)
      }).catch(() => {
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .personal {
    padding: .6rem .1rem 0;
    /deep/ .van-cell {
      align-items: center;
      line-height: .3rem;
      &:not(:last-child)::after {
        right: .16rem;
      }
    }
  }
  .personal-content {
    border-radius: .1rem;
    overflow: hidden;
  }
  .avatar-wrap {
    line-height: .5rem;
    .avatar {
      width: .5rem;
      img {
        display: block;
        width: 100%;
      }
    }
  }
  .logout {
    margin-top: .2rem;
    border: none;
  }
</style>
