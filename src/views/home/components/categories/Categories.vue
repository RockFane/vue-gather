<template>
  <div class="home-categories" :class="hiddenPagination ? 'on' : ''">
    <swiper :options="swiperOption" :class="!hiddenPagination ? 'swiper-no-swiping' : ''" v-if="showSwiper">
      <swiper-slide v-for="(page, index) of pages" :key="index">
        <ul class="cate-list">
          <li class="cate-item" v-for="(item, index) of page" :key="index" @click="gotoCategory(index, item.id)">
            <div class="cate-pic">
              <img :src="item.icon_url" alt="" />
            </div>
            <p class="cate-title">{{item.name}}</p>
          </li>
        </ul>
      </swiper-slide>
      <div class="swiper-pagination" slot="pagination" v-if="hiddenPagination"></div>
    </swiper>
  </div>
</template>

<script>
export default {
  props: {
    categories: Array
  },
  data () {
    return {
      hiddenPagination: true,
      swiperOption: {
        pagination: {
          el: '.swiper-pagination'
        },
        autoplay: false
      }
    }
  },
  computed: {
    pages () {
      const pages = []
      this.categories.forEach((item, index) => {
        const page = Math.floor(index / 10)
        if (!pages[page]) {
          pages[page] = []
        }
        pages[page].push(item)
      })
      return pages
    }
  },
  watch: {
    pages () {
      this.paginationShow()
    }
  },
  methods: {
    showSwiper () {
      return this.pages.length
    },
    paginationShow () {
      if (this.pages.length === 1) {
        this.hiddenPagination = false
      } else {
        this.hiddenPagination = true
      }
    },
    gotoCategory (index, cateId) {
      this.$router.push({
        name: 'category',
        params: {
          currentIndex: index,
          cateId: cateId
        }
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .home-categories {
    &.on {
      .swiper-container {
        padding-bottom: .15rem;
      }
    }
    .cate-list {
      display: flex;
      flex-wrap: wrap;
      .cate-item {
        display: flex;
        flex-wrap: wrap;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        width: 20%;
        margin-top: .1rem;
        &:nth-of-type(-n + 5) {
          margin-top: 0;
        }
        .cate-pic {
          width: .5rem;
          height: .5rem;
          img {
            display: block;
            width: 100%;
          }
        }
        .cate-title {
          height: .15rem;
          line-height: .15rem;
          margin-top: .05rem;
        }
      }
    }
    /deep/ .swiper-pagination {
      display: flex;
      justify-content: center;
      bottom: 0;
      height: .04rem;
    }
    /deep/ .swiper-container-horizontal > .swiper-pagination-bullets .swiper-pagination-bullet {
      margin: 0 .02rem;
    }
    /deep/ .swiper-pagination-bullet {
      width: .04rem;
      height: .04rem;
      background: rgba(#000, .2);
      opacity: 1;
    }
    /deep/ .swiper-pagination-bullet-active {
      width: .1rem;
      border-radius: .06rem;
      background: #1989FA;
      opacity: .7;
    }
  }
</style>
