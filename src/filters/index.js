export const moneyFormat = (money = 0) => {
  return '¥' + Number(money).toFixed(2)
}
