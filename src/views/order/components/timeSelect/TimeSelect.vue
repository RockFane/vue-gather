<template>
  <div class="time-select">
    <div class="title">
      选择送达时间
      <div class="close" @click="close">
        <icon name="close"></icon>
      </div>
    </div>
    <div class="content">
      <div class="left">
        <div
          class="left-item"
          v-for="(item, index) in data"
          :key="index"
          :class="{active: timeSelectLeftIndex === index}"
          @click="clickTimeSelectLeft(index)"
        >{{item.date_str}}</div>
      </div>
      <div
        class="right"
        v-for="(item, index) in data"
        :key="index"
        v-show="index === timeSelectLeftIndex"
      >
        <div
          class="right-item"
          v-for="(sitem, sindex) in item.times"
          :key="sindex"
          :class="{active: timeSelectRightIndex[item.day] === sindex}"
          @click="clickTimeSelectRight(item.day, sitem, sindex)"
        >
          {{sitem.start_time}}-{{sitem.end_time}}
          <icon name="check"></icon>
        </div>
      </div>
    </div>
    <div class="footer">
      <div class="btn" @click="onSave">确定</div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: Array,
      default: function () {
        return []
      }
    }
  },
  data () {
    return {
      timeSelectLeftIndex: 0, // 送达日期
      timeSelectRightIndex: { // 送达时间
        today: 0,
        tomorrow: 0
      },
      deliveryTime: '' // 配送时间
    }
  },
  methods: {
    // 选择送达日期
    clickTimeSelectLeft (index) {
      this.timeSelectLeftIndex = index
    },
    // 选择送达时间
    clickTimeSelectRight (item, sitem, sindex) {
      this.timeSelectRightIndex[item] = sindex
      this.deliveryTime = `${sitem.start_time}-${sitem.end_time}`
    },
    onSave () {
      // 设置默认值
      if (this.deliveryTime === '') {
        const todayTime = this.data[0].times[0]
        const tomorrowTime = this.data[1].times[0]
        this.deliveryTime = this.timeSelectLeftIndex === 0 ? `${todayTime.start_time}-${todayTime.end_time}` : `${tomorrowTime.start_time}-${tomorrowTime.end_time}`
      }
      const date = this.data[this.timeSelectLeftIndex].date_str
      this.$emit('save', date + this.deliveryTime)
    },
    close () {
      this.$emit('close')
    }
  }
}
</script>

<style lang="scss" scoped>
  .time-select {
    width: 3.75rem;
    .title {
      position: relative;
      line-height: .5rem;
      font-size: .16rem;
      text-align: center;
      .close {
        position: absolute;
        top: 0;
        right: 0;
        width: .5rem;
        font-size: .2rem;
        color: #ccc;
      }
    }
    .content {
      display: flex;
      height: 2rem;
      overflow: hidden;
      .left {
        flex: 0 0 30%;
        background: #f5f5f5;
        .left-item {
          line-height: .5rem;
          font-weight: bold;
          text-align: center;
          color: #ccc;
          &.active {
            color: #333;
            background: #fff;
          }
        }
      }
      .right {
        flex: 0 0 70%;
        padding-left: .1rem;
        overflow-y: auto;
        .right-item {
          position: relative;
          line-height: .5rem;
          padding-left: .1rem;
          border-bottom: .01rem solid #eee;
          .icon {
            display: none;
            position: absolute;
            top: 0;
            right: 0;
            width: .5rem;
            font-weight: bold;
            font-size: .2rem;
            text-align: center;
          }
          &.active {
            font-weight: bold;
            color: #1989FA;
            .icon {
              display: block;
            }
          }
        }
      }
    }
    .footer {
      height: .6rem;
      background: #fff;
      overflow: hidden;
      .btn {
        width: 3.55rem;
        height: .4rem;
        line-height: .4rem;
        margin: .1rem;
        border-radius: .2rem;
        font-size: .16rem;
        text-align: center;
        color: #fff;
        background: #1989FA;
      }
    }
  }
</style>
