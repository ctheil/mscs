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

// function addArrs(A, B) {
//   const n = Math.max(A.length, B.length)
//   const result = new Array(n + 1).fill(0)
//   let carry = 0
//   for (let i = n - 1; i >= 0; i--) {
//     const a = A[i]
//     const b = B[i]
//
//     const [_carry, c] = sumOfBits(a, b, carry)
//     carry = _carry
//     result[i + 1] = c
//   }
//   result[0] = carry
//   return result
// }
// const A = [1, 0, 1, 0, 1, 0, 1, 1]
// const B = [1, 1, 1, 0, 1, 0, 1, 0]
// console.log(addArrs(A, B))


function addArrsOfDiffSizes(A, B) {
  const result = Array.from(A.length > B.length ? A : B)
  result.push(0)
  const minN = Math.min(A.length, B.length)
  const maxN = Math.max(A.length, B.length)

  let carry = 0
  for (let i = maxN - 1; i > maxN - minN; i--) {
    const a = A[i]
    const b = B[i]

    const [_carry, c] = sumOfBits(a, b, carry)
    console.log({ a, b, carry, c })
    carry = _carry
    result[i + 1] = c
  }
  result[maxN - minN - 1] = carry
  return result
}
const A1 = [1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1]
const B1 = [1, 1, 1, 0, 1, 0, 1, 0]
console.log(addArrsOfDiffSizes(A1, B1))
