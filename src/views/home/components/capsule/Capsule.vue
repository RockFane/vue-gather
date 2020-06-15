<template>
  <div class="home-capsule">
    <img :src="capsule.image_url" alt="" />
  </div>
</template>

<script>
export default {
  props: {
    capsule: Object
  }
}
</script>

<style lang="scss" scoped>
  .home-capsule {
    margin-top: .1rem;
    img {
      width: 100%;
    }
  }
</style>
