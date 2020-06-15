<template>
  <div class="login">
    <base-header class="header" title="登陆 / 注册"></base-header>
    <div class="logo">
      <img src="@/assets/logo.png" alt="">
    </div>
    <div class="content">
      <van-form ref="form" @submit="onSubmit">
        <div class="form-body">
          <van-field
            v-model="phone"
            type="tel"
            name="phone"
            maxlength="11"
            placeholder="输入手机号 ( 新号码自动注册 )"
            autocomplete="off"
            clearable
          />
          <div class="captcha">
            <van-field
              v-model="captcha"
              type="number"
              name="captcha"
              maxlength="6"
              placeholder="输入验证码"
              :border="false"
              autocomplete="off"
            />
            <div class="send-captcha" v-if="!sendTime" :class="{active: captchaState}" @click="getSmsSendCode">获取验证码</div>
            <div class="send-captcha" v-else>{{sendTime}}秒</div>
          </div>
        </div>
        <van-button class="submit" type="info" native-type="submit" round block :disabled="submitState">登陆</van-button>
      </van-form>
    </div>
  </div>
</template>

<script>
import { mapActions } from 'vuex'
import { smsSendLogin, getSmsSendCode } from '@/api'
export default {
  data () {
    return {
      phone: '', // 手机号码
      captcha: '', // 验证码
      sendTime: 0, // 验证码获取倒计时
      sendTimeInterval: null, // 验证码获取倒计时计时器
      smsSendPhone: null, // 获取到验证码的手机号
      smsSendCode: null, // 获取到的验证码
      loginData: {}
    }
  },
  computed: {
    phoneNumber () {
      const value = this.phone
      if (value.length > 10) {
        return /^1[3456789]\d{9}$/.test(value)
      } else {
        return !(/^1[3456789]\d{9}$/.test(value))
      }
    },
    captchaState () {
      if (this.phone.length > 10 && this.phoneNumber) {
        return true
      } else {
        return false
      }
    },
    submitState () {
      if (this.phone.length > 10 && this.captcha.length > 5) {
        return false
      } else {
        return true
      }
    }
  },
  methods: {
    ...mapActions('user', ['ASYNC_USER_INFO']),
    // 获取验证码
    async getSmsSendCode () {
      if (!this.captchaState) {
        return
      }
      this.sendTime = 30
      this.sendTimeInterval = setInterval(() => {
        this.sendTime--
        if (this.sendTime === 0) {
          clearInterval(this.sendTimeInterval)
        }
      }, 1000)
      const response = await getSmsSendCode(this.phone)
      if (response.success) {
        this.smsSendCode = response.data.send_code
        this.smsSendPhone = response.data.phone
        this.$dialog.alert({
          title: '提示',
          message: `手机号 [${response.data.phone}] 的<br/>验证码为 ${response.data.send_code}`
        }).then(() => {})
      }
    },
    // 提交表单登陆
    async onSubmit (values) {
      if (values.phone !== this.smsSendPhone) {
        this.$toast('请输入正确的手机号码')
        return
      } else if (values.captcha < 5 || Number(values.captcha) !== Number(this.smsSendCode)) {
        this.$dialog.alert({
          title: '提示',
          message: '验证码不正确, 请重新输入'
        }).then(() => {})
        return
      }
      const response = await smsSendLogin(values.phone, values.captcha)
      this.ASYNC_USER_INFO(response.data)
      this.$router.go(-1)
    }
  }
}
</script>

<style lang="scss" scoped>
  .login {
    position: relative;
    height: 100%;
    background: #f5f5f5;
    /deep/ .van-cell {
      line-height: .6rem;
      padding: 0 .1rem;
      &::after {
        left: 0;
      }
    }
  }
  .header {
    color: #fff;
    background: #1989FA;
    .icon {
      font-size: .16rem;
    }
  }
  .logo {
    width: 1rem;
    margin: .5rem auto;
    img {
      display: block;
      width: 100%;
    }
  }
  .content {
    padding: .1rem;
  }
  .form-body {
    border-radius: .1rem;
    background: #fff;
    overflow: hidden;
  }
  .captcha {
    display: flex;
    .send-captcha {
      flex: 0 0 1rem;
      height: .4rem;
      line-height: .4rem;
      margin: .1rem;
      border-radius: .2rem;
      font-size: .14rem;
      text-align: center;
      color: #fff;
      background: #ccc;
      box-shadow: 0 0 0 .1rem transparent;
      transition: all .3s;
      &.active {
        background: #1989FA;
      }
    }
  }
  .submit {
    height: .5rem;
    line-height: .5rem;
    margin-top: .3rem;
    border: none;
    font-size: .16rem;
    /deep/ &.van-button--disabled {
      background: #ccc;
      opacity: 1;
    }
  }
</style>
