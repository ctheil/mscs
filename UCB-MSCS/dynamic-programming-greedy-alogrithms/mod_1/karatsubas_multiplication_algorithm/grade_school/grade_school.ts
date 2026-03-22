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

function add(A, B) {
  if (A.length !== B.length) {
    let [shorter, longer] = A.length < B.length ? [A, B] : [B, A]
    shorter = [...new Array(longer.length - shorter.length).fill(0), ...shorter]
    if (A.length < B.length) {
      A = shorter
    } else {
      B = shorter
    }
  }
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

function mul(a, b) {
  const [m1, m2] = a.length > b.length ? [a, b] : [b, a]
  const product = []
  for (let i = m2.length - 1; i >= 0; i--) {
    const _product = []
    const pad = m2.length - 1 - i
    _product.push(...new Array(pad).fill(0))
    for (let j = m1.length - 1; j >= 0; j--) {
      _product.push(m1[j] * m2[i])
    }
    product.push(_product.reverse())
  }
  let sum = product.pop()
  while (product.length) {
    const curr = product.pop()
    sum = add(sum, curr)
  }
  return sum
}

const A = [1, 1, 1, 0, 1]
const B = [1, 0, 0, 1]

console.log(mul(A, B))
