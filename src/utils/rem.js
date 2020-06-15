(function (win, doc) {
  if (!win.addEventListener) return
  var html = document.documentElement
  function setFont () {
    var w = html.clientWidth
    var k = 375
    html.style.fontSize = w / k * 100 + 'px'
  }
  setFont()
  doc.addEventListener('DOMContentLoaded', setFont, false)
  win.addEventListener('resize', setFont, false)
  win.addEventListener('load', setFont, false)
})(window, document)
