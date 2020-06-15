<template>
  <div class="address-card">
    <div class="select-address" v-if="!addressInfo" @click="clickSelectAddress">
      <span class="info-text">选择收货地址</span>
      <icon class="right-icon" name="right"></icon>
    </div>
    <div class="address-info-wrap" v-if="addressInfo" @click="clickSelectAddress">
      <div class="address-info">
        <div class="address">
          <span>{{addressInfo.address}}{{addressInfo.street_number}}</span>
          <span class="tag" v-if="addressInfo.tag">{{addressInfo.tag}}</span>
          <span class="tag" v-if="addressInfo.isDefault">默认</span>
        </div>
        <div class="contact">
          <div class="name">
            <span>{{addressInfo.name}}</span>
            <span>{{addressInfo.sex}}</span>
          </div>
          <div class="tel">{{addressInfo.mobile}}</div>
        </div>
      </div>
      <icon class="right-icon" name="right"></icon>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    addressInfo: {
      type: Object
    }
  },
  methods: {
    clickSelectAddress () {
      this.$emit('click')
    }
  }
}
</script>

<style lang="scss" scoped>
  .address-card {
    position: relative;
    padding-bottom: .02rem;
    background: #fff;
    &::after {
      content: '';
      position: absolute;
      right: 0;
      bottom: 0;
      left: 0;
      height: .02rem;
      background: repeating-linear-gradient(-45deg,#ff6c6c 0,#ff6c6c 20%,transparent 0,transparent 25%,#1989fa 0,#1989fa 45%,transparent 0,transparent 50%);
      background-size: .8rem;
    }
  }
  .right-icon {
    font-size: .15rem;
    color: #969799;
  }
  .select-address {
    display: flex;
    justify-content: space-between;
    height: .5rem;
    line-height: .5rem;
    padding: 0 .16rem;
    .icon {
      font-size: .17rem;
    }
  }
  .address-info-wrap {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: .1rem .16rem;
    .address-info {
      flex: 1;
      .address {
        line-height: .25rem;
        font-size: .14rem;
        .tag {
          margin-left: .06rem;
          padding: .02rem .05rem;
          border-radius: .04rem;
          font-size: .1rem;
          color: #1989FA;
          background: #E6F7FF;
          vertical-align: middle;
        }
      }
      .contact {
        display: flex;
        line-height: .15rem;
        margin-top: .05rem;
        font-size: .12rem;
        .tel {
          margin-left: .1rem;
        }
      }
    }
    .icon {
      font-size: .17rem;
    }
  }
</style>
