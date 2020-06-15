<template>
  <div class="error">
    <div class="content">
      <div class="error-img">
        <img src="~@/assets/logo.png" :alt="text"/>
      </div>
      <div class="error-info num" v-text="text"></div>
      <div class="error-info text">找不到页面</div>
      <div class="error-timer">{{time}}秒后自动跳转到首页...</div>
      <div class="error-go" @click="goToHome">返回首页</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Error',
  data () {
    return {
      text: '404',
      time: 5,
      timer: null
    }
  },
  mounted () {
    this.setTimer()
  },
  watch: {
    time (val) {
      if (val === 0) {
        clearInterval(this.timer)
        this.goToHome()
      }
    }
  },
  methods: {
    goToHome () {
      this.$router.push({
        path: '/'
      })
    },
    setTimer () {
      this.timer = setInterval(() => {
        this.time--
      }, 1000)
    }
  }
}
</script>

<style lang="scss" scoped>
  .error {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    user-select: none;
    .content {
      width: 100%;
    }
    .error-img {
      width: 1rem;
      margin: 0 auto;
      animation: zoom infinite .6s linear;
      img {
        width: 100%;
      }
    }
    .error-info {
      margin-top: .05rem;
      font-family: impact;
      color: transparent;
      background: linear-gradient(to right, #707070, #1989FA 50%, #707070);
      background-clip: text;
      &.num {
        font-size: .5rem;
      }
      &.text {
        font-size: .25rem;
        font-family: youyuan;
      }
    }
    .error-timer {
      margin-top: .25rem;
      color: #666;
    }
    .error-go {
      width: 1rem;
      height: .3rem;
      line-height: .3rem;
      margin: .25rem auto 0;
      border-radius: .025rem;
      color: #fff;
      background: #1989FA;
    }
  }
  @keyframes zoom {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(.98);
    }
    100% {
      transform: scale(1);
    }
  }
</style>
