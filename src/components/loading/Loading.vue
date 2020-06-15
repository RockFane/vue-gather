<template>
  <div class="loader-wrap" :class="{active: show}">
    <div class="icon"></div>
  </div>
</template>

<script>
export default {
  props: {
    show: {
      type: Boolean,
      default: true
    }
  }
}
</script>

<style lang="scss" scoped>
  .loader-wrap {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 4;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #fff;
    visibility: hidden;
    opacity: 0;
    transition: all .6s;
    &.active {
      visibility: visible;
      opacity: 1;
    }
  }
  .icon {
    display: inline-block;
    width: .5rem;
    height: .5rem;
    border-radius: 50%;
    vertical-align: middle;
    transform: rotateZ(45deg);
    perspective: 1000px;
    pointer-events: none;
    &::before,
    &::after {
      content: '';
      display: block;
      position: absolute;
      top: 0;
      left: 0;
      width: inherit;
      height: inherit;
      border-radius: 50%;
      animation: 1s spin linear infinite;
    }
    &::before {
      transform: rotateX(70deg);
    }
    &::after {
      transform: rotateY(70deg);
      animation-delay: .4s;
      filter: grayscale(100%);
    }
  }
  @keyframes spin {
    0%,
    100% {
      box-shadow: .1rem 0px 0 0px #1989FA;
    }
    12% {
      box-shadow: .1rem .1rem 0 0 #1989FA;
    }
    25% {
      box-shadow: 0 .1rem 0 0px #1989FA;
    }
    37% {
      box-shadow: -.1rem .1rem 0 0 #1989FA;
    }
    50% {
      box-shadow: -.1rem 0 0 0 #1989FA;
    }
    62% {
      box-shadow: -.1rem -.1rem 0 0 #1989FA;
    }
    75% {
      box-shadow: 0px -.1rem 0 0 #1989FA;
    }
    87% {
      box-shadow: .1rem -.1rem 0 0 #1989FA;
    }
  }
</style>
