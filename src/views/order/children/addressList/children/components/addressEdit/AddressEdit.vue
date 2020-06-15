<template>
  <div class="address-edit">
    <van-form @submit="onSubmit">
      <van-field v-model="name" name="name" label="联系人" placeholder="请填写姓名" clearable />
      <van-field name="sex">
        <template #input>
          <van-radio-group class="gender" v-model="sex">
            <van-radio v-for="(item, index) in genderList" :key="index" :name="item">
              <span>{{item}}</span>
            </van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field v-model="mobile" name="mobile" type="number" label="手机号" placeholder="请填写手机号" maxlength="11" clearable />
      <van-field name="address" label="收货地址" placeholder="请选择收货地址" is-link readonly :value="userAddress.name" @click="gotoPage('map')"/>
      <van-field v-model="street_number" name="street_number" label="门牌号" placeholder="例: 9号楼703室" maxlength="40" clearable />
      <van-field name="tag" label="标签">
        <template #input>
          <van-radio-group class="tag-list" v-model="tag">
            <van-radio v-for="(item, index) in tagList" :key="index" :name="item">
              <span class="tag" slot="icon" slot-scope="props" :class="props.checked ? 'active' : ''">{{item}}</span>
            </van-radio>
          </van-radio-group>
        </template>
      </van-field>
      <van-field name="isDefault" label="设为默认地址" input-align="right">
        <template #input>
          <van-switch v-model="isDefault" size="28" />
        </template>
      </van-field>
      <van-button class="submit" type="info" native-type="submit" round block>保存</van-button>
    </van-form>
  </div>
</template>

<script>
import { mapState } from 'vuex'
export default {
  props: {
    addressInfo: {
      type: Object,
      default: function () {
        return {}
      }
    }
  },
  data () {
    return {
      id: '',
      name: '', // 联系人
      sex: '', // 性别
      mobile: '', // 手机号
      address: '', // 收货地址
      street_number: '', // 门牌号
      tag: '', // 标签
      isDefault: false, // 是否为默认地址
      genderList: ['先生', '女士'],
      tagList: ['家', '父母家', '公司']
    }
  },
  computed: {
    ...mapState('user', [
      'userAddress'
    ])
  },
  watch: {
    addressInfo: {
      handler () {
        if (this.addressInfo) {
          this.id = this.addressInfo.id
          this.name = this.addressInfo.name
          this.sex = this.addressInfo.sex
          this.mobile = this.addressInfo.mobile
          this.address = this.addressInfo.address
          this.street_number = this.addressInfo.street_number
          this.tag = this.addressInfo.tag
          this.isDefault = this.addressInfo.isDefault
        }
      },
      deep: true,
      immediate: true
    }
  },
  methods: {
    onSubmit (values) {
      if (this.addressInfo) {
        values.id = this.id
      }
      this.$emit('save', values)
    },
    gotoPage (name, params) {
      this.$router.push({
        name: name,
        params: params
      })
    }
  }
}
</script>

<style lang="scss" scoped>
  .address-edit {
    /deep/ .van-cell {
      line-height: .3rem;
    }
  }
  .gender {
    display: flex;
    flex: 1;
    height: .3rem;
    padding-left: .9rem;
    font-size: .14rem;
    .van-radio {
      margin-right: .1rem;
    }
  }
  .tag-list {
    display: flex;
    /deep/ .van-radio__icon {
      height: .3rem;
      line-height: .3rem;
      margin-right: .1rem;
      font-size: .14rem;
    }
    .tag {
      padding: .025rem .1rem;
      border: .01rem solid;
      border-radius: .2rem;
      color: #999;
      &.active {
        color: #1989FA;
        background: #E6F7FF;
      }
    }
  }
  .submit {
    width: 3.55rem;
    margin: .3rem auto 0;
  }
</style>
