<template>
  <div class="home-carousel">
    <swiper :options="homeCarousel" v-if="showSwiper">
      <swiper-slide v-for="(item, index) in slideList" :key="index">
        <img :src="item.icon_url" />
      </swiper-slide>
      <div class="swiper-pagination" slot="pagination"></div>
    </swiper>
  </div>
</template>

<script>
export default {
  props: {
    slideList: Array
  },
  data () {
    return {
      homeCarousel: {
        pagination: {
          el: '.swiper-pagination'
        },
        loop: true,
        autoplay: {
          delay: 3000,
          disableOnInteraction: false
        }
      }
    }
  },
  computed: {
    showSwiper () {
      return this.slideList.length
    }
  }
}
</script>

<style lang="scss" scoped>
  .home-carousel {
    position: relative;
    img {
      display: block;
      width: 100%;
      border-radius: .05rem;
    }
    .swiper-slide {
      padding: 0 .1rem;
    }
    /deep/ .swiper-pagination {
      display: flex;
      left: auto;
      right: .2rem;
      bottom: .1rem;
      width: auto;
      height: .08rem;
    }
    /deep/ .swiper-container-horizontal > .swiper-pagination-bullets .swiper-pagination-bullet {
      margin: 0;
      margin-left: .05rem;
      &:nth-of-type(-n + 1) {
        margin-left: 0;
      }
    }
    /deep/ .swiper-pagination-bullet {
      width: .08rem;
      height: .08rem;
      background: #fff;
      opacity: .8;
    }
    /deep/ .swiper-pagination-bullet-active {
      background: #1989FA;
    }
  }
</style>
