## Adding two arrays
`add(a, b)` 
 assume both arrays are the same size, if not pad with `0` 
 let `n` be the size of `a, b`
 `C = [0, 1, ......, 0]` n+1 bits
 Adding bits 
 - bit by bit starting with the least significant bit

```
[1,0,1,0,1,1]
[1,1,1,0,1,0]
-------------
           1 // 1 + 0 = 1
         0 // 1 + 1 = 0 carryover 1
        1 // 1 + 0 + 0 = 1
      0 // carryover 1
    0 // carryover 1
  1 // carryover 1
1
[1, 1, 1, 1, 1, 1, 1]
```

```ts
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
```

```python
def subOfBits(a, b, carry):
    if a == 0 and b == 0 and carry == 0:
        return 0, 0
    elif a == 0 and b == 0 and carry == 1:
        return 0, 1

    elif a == 0 and b == 1 and carry == 0:
        return 0, 1
    elif a == 0 and b == 1 and carry == 1:
        return 1, 0

    elif a == 1 and b == 0 and carry == 0:
        return 0, 1
    elif a == 1 and b == 0 and carry == 1:
        return 1, 0

    elif a == 1 and b == 1 and carry == 0:
        return 1, 0
    elif a == 1 and b == 1 and carry == 1:
        return 1, 1
    return 0, 0


def addArrs(A, B):
    n = max(len(A), len(B))
    result = [0] * (n + 1)
    carry = 0
    for i in range(n - 1, -1, -1):
        a = A[i]
        b = B[i]

        _carry, c = subOfBits(a, b, carry)
        carry = _carry
        result[i + 1] = c
    result[0] = carry
    return result


A = [1, 0, 1, 0, 1, 0, 1, 1]
B = [1, 1, 1, 0, 1, 0, 1, 0]
print(addArrs(A, B))
```


These algos assume the sizes of the two arrays are the same. How to ensure this works for arrays with different sizes *without padding the smaller array?*

