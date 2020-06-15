import axios from 'axios'

export default function request (url = '', params = {}, type = 'GET') {
  let promise
  return new Promise((resolve, reject) => {
    if (type.toUpperCase() === 'GET') {
      url += '?Rock-' + timeStamp()
      promise = axios.get(url)
    } else if (type.toUpperCase() === 'POST') {
      promise = axios.post(url, params)
    }
    promise.then((response) => {
      resolve(response.data)
    }).catch(error => {
      reject(error)
    })
  })
}

// 时间戳
function timeStamp () {
  const time = new Date().getTime()
  return time
}
