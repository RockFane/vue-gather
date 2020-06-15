module.exports = {
  publicPath: '',
  devServer: {
    open: true, // 是否自动打开浏览器页面
    host: '0.0.0.0', // 指定使用一个 host。默认是 localhost
    port: 8080
  },
  configureWebpack: {
    externals: {
     AMap: 'AMap',
     AMapUI: 'AMapUI'
    }
  }
}