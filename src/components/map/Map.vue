<template>
  <div class="fixed-wrap">
    <base-header class="van-hairline--bottom" title="选择地址"></base-header>
    <div class="search-wrap">
      <van-field
        class="search"
        v-model="address"
        placeholder="请输入您的收货地址"
        clearable
        @focus="showShade"
        @input="searchAddress"
        @clear="clearSearch"
      >
        <div slot="left-icon">
          <icon name="search"></icon>
        </div>
      </van-field>
      <van-overlay class-name="shade" :show="shade" @click="shade = false" />
      <scroll-view class="search-list" :data="addressList" v-show="searchList.length" ref="searchList">
        <div>
          <div class="item" v-for="(item, index) in searchList" :key="index" @click="clickAddress(item)">
            <div class="name">{{item.name}}</div>
            <div class="info">{{item.address}}</div>
          </div>
        </div>
      </scroll-view>
    </div>
    <div class="map" ref="map"></div>
    <scroll-view class="address-list" :data="addressList">
      <div>
        <div class="item" v-for="(item, index) in addressList" :key="index" @click="clickAddress(item)">
          <div class="name"><span>[当前]</span>{{item.name}}</div>
          <div class="info">{{item.address}}</div>
        </div>
      </div>
    </scroll-view>
  </div>
</template>

<script>
import AMap from 'AMap'
import AMapUI from 'AMapUI'
import { mapMutations } from 'vuex'
export default {
  data () {
    return {
      city: '440309', // 当前城市, 默认为深圳
      address: '',
      center: [], // 设置默认中心点
      addressList: [],
      searchList: [],
      shade: false
    }
  },
  mounted () {
    this._initMap()
  },
  methods: {
    ...mapMutations('user', ['USER_ADDRESS']),
    clickAddress (item) {
      this.USER_ADDRESS({
        address: item
      })
      this.$router.go(-1)
    },
    clearSearch () {
      this.shade = false
      this.searchList = []
    },
    showShade () {
      this.shade = true
    },
    searchAddress () {
      const self = this
      if (self.address === '') return
      AMap.plugin(['AMap.Autocomplete', 'AMap.PlaceSearch'], () => {
        const placeSearch = new AMap.PlaceSearch({
          city: self.city
        })
        placeSearch.search(self.address, (status, result) => {
          self.searchList = result.poiList.pois
          self.$refs.searchList.refresh()
        })
      })
    },
    _initMap () {
      const self = this
      AMapUI.loadUI(['misc/PositionPicker'], (PositionPicker) => {
        // 初始化地图
        self.map = new AMap.Map(self.$refs.map, {
          resizeEnable: true, // 是否监控地图容器尺寸变化
          zoom: 16 // 初始化地图层级
        })
        AMap.plugin(['AMap.Geolocation', 'AMap.Autocomplete', 'AMap.PlaceSearch'], () => {
          // 浏览器定位
          const geolocation = new AMap.Geolocation({
            enableHighAccuracy: true, // 是否使用高精度定位
            convert: false, // 关闭坐标偏移
            timeout: 10000, // 设置定位超时时间
            buttonPosition: 'RT', // 定位按钮的排放位置
            buttonOffset: new AMap.Pixel(10, 10), // 定位按钮的停靠位置的偏移量
            panToLocation: true, // 定位成功后将定位到的位置作为地图中心点
            zoomToAccuracy: true, // 定位成功后调整地图视野范围使定位位置及精度范围视野内可见
            showMarker: false, // 关闭定位成功后在定位到的位置显示点标记
            showCircle: false // 关闭定位成功后用圆圈表示定位精度范围
          })
          geolocation.getCurrentPosition((status, result) => {
            if (status === 'complete') {
              // 定位成功, 将定位点设为中心
              self.center = [result.position.lng, result.position.lat]
            } else {
              self.$toast('定位超时, 请检查GPS设置')
            }
          })
          // 添加定位控件
          self.map.addControl(geolocation)
        })
        // 拖拽定位
        const positionPicker = new PositionPicker({
          mode: 'dragMap',
          map: self.map
        })
        positionPicker.on('success', (positionResult) => {
          // 设置城市
          self.city = positionResult.regeocode.addressComponent.city
          // 获取中心点附近的地址
          self.addressList = positionResult.regeocode.pois
        })
        positionPicker.start()
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  /deep/ .amap-copyright {
    display: none;
    visibility: hidden !important;
  }
  /deep/ .amap-geolocation-con {
    &.amap-locate-loading {
      .amap-geo {
        &::before,
        &::after {
          animation: fade .6s linear infinite;
        }
      }
    }
    .amap-geo {
      position: relative;
      right: 0;
      width: .4rem;
      height: .4rem;
      background: #fff;
      overflow: hidden;
      &::before {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        z-index: 2;
        width: .08rem;
        height: .08rem;
        margin: auto;
        border-radius: 50%;
        background: #797B79;
        box-shadow: 0 0 0 .05rem #fff, 0 0 0 .06rem #797B79;
      }
      &::after {
        content: '';
        position: absolute;
        top: 0;
        right: 0;
        bottom: 0;
        left: 0;
        width: .2rem;
        height: .2rem;
        margin: auto;
        box-shadow: -11px -11px 0 0 #fff, 11px -11px 0 0 #fff, 11px 11px 0 0 #fff, -11px 11px 0 0 #fff, 0 0 0 3px #797B79;
      }
    }
  }
  .search-wrap {
    position: relative;
    padding: .1rem;
    background: #fff;
    .search {
      height: .4rem;
      line-height: .4rem;
      padding: 0 .15rem;
      border-radius: .2rem;
      font-size: .12rem;
      text-align: center;
      color: #666;
      background: #F5F5F5;
    }
    .search-list {
      position: absolute;
      top: 100%;
      right: 0;
      left: 0;
      z-index: 99999;
      height: calc(100vh - 1.1rem);
      background: #fff;
      overflow-y: auto;
    }
  }
  .shade {
    top: 1.1rem;
    z-index: 99999;
    height: calc(100vh - 1.1rem);
  }
  .map {
    width: 100%;
    height: 2.5rem;
  }
  .address-list {
    height: calc(100vh - 3.6rem);
    background: #fff;
    overflow: hidden;
  }
  .item {
    padding: .1rem;
    border-top: .01rem solid #ccc;
    &:nth-of-type(1) {
      border-top: none;
      .name span {
        display: inline-block;
      }
    }
    .name {
      line-height: .3rem;
      font-size: .16rem;
      span {
        display: none;
        margin-right: .05rem;
        color: #1989FA;
      }
    }
    .info {
      line-height: .2rem;
      font-size: .14rem;
      color: #A1A1A1;
    }
  }
  @keyframes fade {
    0% {
      opacity: 0;
    }
    100% {
      opacity: 1;
    }
  }
</style>
