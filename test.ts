// BRUTE FORCE
// const prices = [2, 1, 0, 8, 15, 7, -1, 6]
// function brute() {
//
//   let maxProfitIdxs = [0, 1]
//   for (let i = 0; i < prices.length - 1; i++) {
//     for (let j = i + 1; j < prices.length - 1; j++) {
//       const profit = prices[j] - prices[i]
//       if (Math.max(profit, prices[maxProfitIdxs[1] - maxProfitIdxs[0]]) === profit) {
//         maxProfitIdxs = [i, j]
//       }
//     }
//   }
//
//   console.log(maxProfitIdxs)
// }


function maxElement(arr, l, u) {
  let max = 0
  for (let i = l; i <= u; i++) {
    max = Math.max(max, arr[i])
  }
  return max
}
function minElement(arr, l, u) {
  let min = Infinity
  for (let i = l; i <= u; i++) {
    min = Math.min(min, arr[i])
  }
  return min
}

function getMaxSubArray(arr, l, r) {
  // BASE
  if (l === r) return 0
  else if (l === r + 1) return Math.max(arr[r] - arr[l], 0)

  // // DEVIDE
  const mid = Math.floor((l + r) / 2)
  const m1 = getMaxSubArray(arr, l, mid)
  const m2 = getMaxSubArray(arr, mid + 1, r)

  // CALC
  //
  const [minLeft, maxRight] = [minElement(arr, l, mid), maxElement(arr, mid + 1, r)]
  return Math.max(m1, m2, maxRight - minLeft)
}

// const result = getMaxSubArray(prices, 0, prices.length - 1)
// console.log(result)



function sumOfBits(a, b, carry) {
  if (a === 0 && b === 0 && carry === 0) return [0, 0]
  else if (a === 0 && b === 0 && carry === 1) return [0, 1]

  else if (a === 0 && b === 1 && carry === 0) return [0, 1]
  else if (a === 0 && b === 1 && carry === 1) return [1, 0]

  else if (a === 1 && b === 0 && carry === 0) return [0, 1]
  else if (a === 1 && b === 0 && carry === 1) return [1, 0]

  else if (a === 1 && b === 1 && carry === 0) return [1, 0]
  else if (a === 1 && b === 1 && carry === 1) return [1, 1]
  // default 
  return [0, 0]
}

function addArrs(A, B) {
  const n = Math.max(A.length, B.length)
  const result = new Array(n + 1).fill(0)
  let carry = 0
  for (let i = n - 1; i >= 0; i--) {
    const a = A[i]
    const b = B[i]

    const [_carry, c] = sumOfBits(a, b, carry)
    carry = _carry
    result[i + 1] = c
  }
  result[0] = carry
  return result
}
const A = [1, 0, 1, 0, 1, 0, 1, 1]
const B = [1, 1, 1, 0, 1, 0, 1, 0]
console.log(addArrs(A, B))
